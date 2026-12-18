package com.stayoriginal.so.lead;

import com.stayoriginal.so.common.ApiException;
import com.stayoriginal.so.venture.VentureRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
public class EnquiryController {

    private static final Set<String> STATUSES = Set.of("NEW", "IN_REVIEW", "QUOTED", "CLOSED");

    public record EnquiryRequest(@NotBlank String ventureSlug,
                                 UUID serviceId,
                                 @NotBlank @Size(max = 160) String contactName,
                                 @NotBlank @Email String contactEmail,
                                 @Size(max = 40) String contactPhone,
                                 @NotBlank @Size(min = 10, max = 4000) String message) {}

    public record EnquiryDto(UUID id, String ventureId, String contactName, String contactEmail,
                             String message, String status, Instant createdAt) {}

    public record StatusPatch(@NotBlank String status) {}

    private final EnquiryRepository enquiries;
    private final VentureRepository ventures;

    public EnquiryController(EnquiryRepository enquiries, VentureRepository ventures) {
        this.enquiries = enquiries;
        this.ventures = ventures;
    }

    @PostMapping("/enquiries")
    @ResponseStatus(HttpStatus.CREATED)
    public EnquiryDto create(@Valid @RequestBody EnquiryRequest req, Authentication auth) {
        var venture = ventures.findBySlug(req.ventureSlug())
                .orElseThrow(() -> ApiException.badRequest("Unknown venture"));
        Enquiry e = new Enquiry();
        e.setId(UUID.randomUUID());
        if (auth != null && auth.getPrincipal() instanceof UUID uid) {
            e.setUserId(uid);
        }
        e.setVentureId(venture.getId());
        e.setServiceId(req.serviceId());
        e.setContactName(req.contactName().trim());
        e.setContactEmail(req.contactEmail().trim());
        e.setContactPhone(req.contactPhone());
        e.setMessage(req.message().trim());
        e.setStatus("NEW");
        e.setCreatedAt(Instant.now());
        return toDto(enquiries.save(e));
    }

    /** Customers only ever see their own enquiries (filtered by the authenticated user id, never a request id). */
    @GetMapping("/me/enquiries")
    public List<EnquiryDto> mine(Authentication auth) {
        return enquiries.findByUserIdOrderByCreatedAtDesc((UUID) auth.getPrincipal())
                .stream().map(EnquiryController::toDto).toList();
    }

    @GetMapping("/admin/enquiries")
    public List<EnquiryDto> all() {
        return enquiries.findAllByOrderByCreatedAtDesc().stream().map(EnquiryController::toDto).toList();
    }

    @PatchMapping("/admin/enquiries/{id}")
    public EnquiryDto updateStatus(@PathVariable UUID id, @Valid @RequestBody StatusPatch patch) {
        if (!STATUSES.contains(patch.status())) {
            throw ApiException.badRequest("Status must be one of " + STATUSES);
        }
        Enquiry e = enquiries.findById(id).orElseThrow(() -> ApiException.notFound("Enquiry"));
        e.setStatus(patch.status());
        return toDto(enquiries.save(e));
    }

    private static EnquiryDto toDto(Enquiry e) {
        return new EnquiryDto(e.getId(), e.getVentureId().toString(), e.getContactName(), e.getContactEmail(),
                e.getMessage(), e.getStatus(), e.getCreatedAt());
    }
}
