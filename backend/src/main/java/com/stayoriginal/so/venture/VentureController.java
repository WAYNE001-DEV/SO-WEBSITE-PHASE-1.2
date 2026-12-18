package com.stayoriginal.so.venture;

import com.stayoriginal.so.catalogue.CatalogueRepository;
import com.stayoriginal.so.common.ApiException;
import java.util.List;
import java.util.UUID;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
public class VentureController {

    public record VentureDto(String slug, String name, String tagline, String description, String status) {}

    public record ServiceDto(UUID id, String name, String slug, String description,
                             String priceDisplay, boolean quoteRequired) {}

    private final VentureRepository ventures;
    private final CatalogueRepository catalogue;

    public VentureController(VentureRepository ventures, CatalogueRepository catalogue) {
        this.ventures = ventures;
        this.catalogue = catalogue;
    }

    @GetMapping("/ventures")
    public List<VentureDto> list() {
        return ventures.findAllByOrderByDisplayOrderAsc().stream().map(VentureController::toDto).toList();
    }

    @GetMapping("/ventures/{slug}")
    public VentureDto get(@PathVariable String slug) {
        return ventures.findBySlug(slug).map(VentureController::toDto)
                .orElseThrow(() -> ApiException.notFound("Venture"));
    }

    @GetMapping("/ventures/{slug}/services")
    public List<ServiceDto> services(@PathVariable String slug) {
        Venture v = ventures.findBySlug(slug).orElseThrow(() -> ApiException.notFound("Venture"));
        return catalogue.findByVentureIdAndStatusOrderByName(v.getId(), "ACTIVE").stream()
                .map(s -> new ServiceDto(s.getId(), s.getName(), s.getSlug(), s.getDescription(),
                        s.getPriceDisplay(), s.isQuoteRequired()))
                .toList();
    }

    /** Catalogue of all active services/products across the ecosystem. */
    @GetMapping("/products")
    public List<ServiceDto> products() {
        return catalogue.findByStatusOrderByName("ACTIVE").stream()
                .map(s -> new ServiceDto(s.getId(), s.getName(), s.getSlug(), s.getDescription(),
                        s.getPriceDisplay(), s.isQuoteRequired()))
                .toList();
    }

    private static VentureDto toDto(Venture v) {
        return new VentureDto(v.getSlug(), v.getName(), v.getTagline(), v.getDescription(), v.getStatus());
    }
}
