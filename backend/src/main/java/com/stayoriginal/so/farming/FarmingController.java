package com.stayoriginal.so.farming;

import com.stayoriginal.so.common.ApiException;
import com.stayoriginal.so.lead.Enquiry;
import com.stayoriginal.so.lead.EnquiryRepository;
import com.stayoriginal.so.venture.VentureRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.sql.Timestamp;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/**
 * SO FARMING, stages A and B (blueprint V1.1 sections 18.10 and 18.13).
 * Public catalogue, public-safe traceability, partner/retail applications and wholesale enquiries.
 * Orders, operations (batches, quality, temperature, holds) and the produce-offer workflow are NOT built yet.
 */
@RestController
@RequestMapping("/api/v1/farming")
public class FarmingController {

    public record ProductDto(UUID id, String slug, String category, String name, String description,
                             String unit, String packSize, String priceMode, String status) {}

    public record CategoryDto(String category, int products) {}

    /** Only approved public fields. No farm, supplier, personal or internal inspection data. */
    public record PublicTraceDto(String batchCode, String productName, LocalDate productionDate,
                                 LocalDate packedDate, String statement) {}

    public record PartnerApplicationRequest(
            @NotBlank @Size(max = 200) String businessName,
            @NotBlank @Pattern(regexp = "EGGS|DAIRY|MEAT|FRESH|MIXED", message = "partnerType must be EGGS, DAIRY, MEAT, FRESH or MIXED") String partnerType,
            @NotBlank @Size(min = 10, max = 4000) String details) {}

    public record PartnerDto(UUID id, String businessName, String partnerType, String applicationStatus,
                             String contractStatus) {}

    public record RetailApplicationRequest(@NotBlank @Size(max = 200) String businessName,
                                           @NotBlank @Size(max = 4000) String deliveryProfile) {}

    public record RetailDto(UUID id, String businessName, String verificationStatus) {}

    public record WholesaleRequest(@NotBlank @Size(max = 160) String contactName,
                                   @NotBlank @Email String contactEmail,
                                   @Size(max = 40) String contactPhone,
                                   @NotBlank @Size(max = 200) String product,
                                   @NotBlank @Size(max = 200) String estimatedVolume,
                                   @NotBlank @Size(max = 200) String frequency,
                                   @NotBlank @Size(max = 300) String deliveryLocation,
                                   @Size(max = 3000) String notes) {}

    private final JdbcTemplate jdbc;
    private final VentureRepository ventures;
    private final EnquiryRepository enquiries;

    public FarmingController(JdbcTemplate jdbc, VentureRepository ventures, EnquiryRepository enquiries) {
        this.jdbc = jdbc;
        this.ventures = ventures;
        this.enquiries = enquiries;
    }

    private static final String PRODUCT_COLS =
            "SELECT id, slug, category, name, description, unit, pack_size, price_mode, status FROM farm_products ";

    private static ProductDto product(java.sql.ResultSet rs, int i) throws java.sql.SQLException {
        return new ProductDto(rs.getObject("id", UUID.class), rs.getString("slug"), rs.getString("category"),
                rs.getString("name"), rs.getString("description"), rs.getString("unit"), rs.getString("pack_size"),
                rs.getString("price_mode"), rs.getString("status"));
    }

    @GetMapping("/products")
    public List<ProductDto> products(@RequestParam(required = false) String category) {
        if (category == null || category.isBlank()) {
            return jdbc.query(PRODUCT_COLS + "WHERE status <> 'INACTIVE' ORDER BY category, name",
                    FarmingController::product);
        }
        return jdbc.query(PRODUCT_COLS + "WHERE status <> 'INACTIVE' AND category = ? ORDER BY name",
                FarmingController::product, category);
    }

    @GetMapping("/products/{slug}")
    public ProductDto productBySlug(@PathVariable String slug) {
        return jdbc.query(PRODUCT_COLS + "WHERE slug = ? AND status <> 'INACTIVE'", FarmingController::product, slug)
                .stream().findFirst().orElseThrow(() -> ApiException.notFound("Product"));
    }

    @GetMapping("/categories")
    public List<CategoryDto> categories() {
        return jdbc.query("SELECT category, COUNT(*) AS n FROM farm_products WHERE status <> 'INACTIVE' "
                        + "GROUP BY category ORDER BY category",
                (rs, i) -> new CategoryDto(rs.getString("category"), rs.getInt("n")));
    }

    /** Delivery areas are not confirmed yet, so none are published. */
    @GetMapping("/delivery-areas")
    public List<String> deliveryAreas() {
        return List.of();
    }

    @GetMapping("/batches/{batchCode}/public-traceability")
    public PublicTraceDto traceability(@PathVariable String batchCode) {
        // Held, disposed or unknown batches all return the same 404 so nothing is leaked.
        return jdbc.query("SELECT b.batch_code, p.name, b.production_date, b.packed_at FROM farm_batches b "
                        + "JOIN farm_products p ON p.id = b.product_id "
                        + "WHERE b.batch_code = ? AND b.status IN ('RELEASED','DISPATCHED')",
                (rs, i) -> {
                    java.sql.Date prod = rs.getDate("production_date");
                    Timestamp packed = rs.getTimestamp("packed_at");
                    return new PublicTraceDto(rs.getString("batch_code"), rs.getString("name"),
                            prod == null ? null : prod.toLocalDate(),
                            packed == null ? null : packed.toLocalDateTime().toLocalDate(),
                            "Handling and quality records are held by SO FARMING and are not shown publicly. "
                                    + "SO FARMING supports compliance; it does not itself certify food.");
                }, batchCode).stream().findFirst().orElseThrow(() -> ApiException.notFound("Batch"));
    }

    @PostMapping("/partner-applications")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public PartnerDto applyPartner(@Valid @RequestBody PartnerApplicationRequest req, Authentication auth) {
        UUID userId = (UUID) auth.getPrincipal();
        Integer existing = jdbc.queryForObject("SELECT COUNT(*) FROM farm_partners WHERE user_id = ?",
                Integer.class, userId);
        if (existing != null && existing > 0) {
            throw new ApiException(HttpStatus.CONFLICT, "You already have a partner application");
        }
        UUID id = UUID.randomUUID();
        Timestamp now = Timestamp.from(Instant.now());
        jdbc.update("INSERT INTO farm_partners (id, user_id, business_name, partner_type, application_status, "
                        + "contract_status, application_details, created_at, updated_at) "
                        + "VALUES (?,?,?,?,?,?,?,?,?)",
                id, userId, req.businessName().trim(), req.partnerType(), "PENDING", "NONE", req.details().trim(),
                now, now);
        return new PartnerDto(id, req.businessName().trim(), req.partnerType(), "PENDING", "NONE");
    }

    /** A partner only ever sees their own record: the query is keyed on the authenticated user id. */
    @GetMapping("/partners/me")
    public PartnerDto myPartner(Authentication auth) {
        return jdbc.query("SELECT id, business_name, partner_type, application_status, contract_status "
                                + "FROM farm_partners WHERE user_id = ?",
                        (rs, i) -> new PartnerDto(rs.getObject("id", UUID.class), rs.getString("business_name"),
                                rs.getString("partner_type"), rs.getString("application_status"),
                                rs.getString("contract_status")), (UUID) auth.getPrincipal())
                .stream().findFirst().orElseThrow(() -> ApiException.notFound("Partner application"));
    }

    @PostMapping("/retail/applications")
    @ResponseStatus(HttpStatus.CREATED)
    public RetailDto applyRetail(@Valid @RequestBody RetailApplicationRequest req, Authentication auth) {
        UUID id = UUID.randomUUID();
        jdbc.update("INSERT INTO farm_retail_accounts (id, user_id, business_name, verification_status, "
                        + "delivery_profile, created_at) VALUES (?,?,?,?,?,?)",
                id, (UUID) auth.getPrincipal(), req.businessName().trim(), "PENDING", req.deliveryProfile().trim(),
                Timestamp.from(Instant.now()));
        return new RetailDto(id, req.businessName().trim(), "PENDING");
    }

    /** Wholesale enquiries land in the shared enquiry queue for the SO Farming venture. */
    @PostMapping("/wholesale-enquiries")
    @ResponseStatus(HttpStatus.CREATED)
    public void wholesale(@Valid @RequestBody WholesaleRequest req, Authentication auth) {
        var venture = ventures.findBySlug("so-farming").orElseThrow(() -> ApiException.notFound("Venture"));
        Enquiry e = new Enquiry();
        e.setId(UUID.randomUUID());
        if (auth != null && auth.getPrincipal() instanceof UUID uid) {
            e.setUserId(uid);
        }
        e.setVentureId(venture.getId());
        e.setContactName(req.contactName().trim());
        e.setContactEmail(req.contactEmail().trim());
        e.setContactPhone(req.contactPhone());
        e.setMessage("WHOLESALE ENQUIRY\nProduct: " + req.product() + "\nEstimated volume: " + req.estimatedVolume()
                + "\nFrequency: " + req.frequency() + "\nDelivery location: " + req.deliveryLocation()
                + (req.notes() == null || req.notes().isBlank() ? "" : "\nNotes: " + req.notes()));
        e.setStatus("NEW");
        e.setCreatedAt(Instant.now());
        enquiries.save(e);
    }
}
