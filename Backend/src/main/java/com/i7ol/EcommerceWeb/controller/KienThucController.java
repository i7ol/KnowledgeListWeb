package com.i7ol.EcommerceWeb.controller;

import com.i7ol.EcommerceWeb.dto.request.ApiResponse;
import com.i7ol.EcommerceWeb.dto.request.KienThucCreationRequest;
import com.i7ol.EcommerceWeb.dto.request.KienThucUpdateRequest;
import com.i7ol.EcommerceWeb.entity.Kien_Thuc;
import com.i7ol.EcommerceWeb.repository.KienThucRepository;
import com.i7ol.EcommerceWeb.service.KienThucService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/kienthuc")
public class KienThucController {
    @Autowired
    KienThucService kienThucService;
    @Autowired
    KienThucRepository kienThucRepository;


    @PostMapping
    public ResponseEntity<ApiResponse<Kien_Thuc>> createKienThuc(@RequestBody @Valid KienThucCreationRequest request){
        Kien_Thuc createKienThuc = kienThucService.createKienThuc(request);

        ApiResponse<Kien_Thuc> response = ApiResponse.<Kien_Thuc>builder()
                .code(200)
                .message("Kiến thức đã tạo")
                .result(createKienThuc)
                .build();
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

//    @GetMapping
//    List<Kien_Thuc> getAllKienThuc(){
//        return kienThucService.getAllKienThuc();
//    }
//    @GetMapping
//    public ResponseEntity<ApiResponse<List<Kien_Thuc>>> getAllKienThuc(
//            @RequestParam(defaultValue = "0") int page,
//            @RequestParam(defaultValue = "10") int size
//    ) {
//        var pageResult = kienThucService.getKienThucPage(page, size);
//
//        ApiResponse<List<Kien_Thuc>> response = ApiResponse.<List<Kien_Thuc>>builder()
//                .code(200)
//                .message("Danh sách kiến thức theo phân trang")
//                .result(pageResult.getContent())
//                .build();
//
//        return ResponseEntity.ok(response);
//}
@GetMapping
public ResponseEntity<ApiResponse<Map<String, Object>>> getAllKienThuc(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size
//        @RequestParam(defaultValue = "id") String sortBy,
//        @RequestParam(defaultValue = "desc") String sortDir
) {
//    Sort sort = sortDir.equalsIgnoreCase("asc")
//            ? Sort.by(sortBy).ascending()
//            : Sort.by(sortBy).descending();

    Pageable pageable = PageRequest.of(page, size);
    Page<Kien_Thuc> pageResult = kienThucRepository.findAll(pageable);

    //Gói dữ liệu trả về cho FE
    Map<String, Object> result = new HashMap<>();
    result.put("content", pageResult.getContent());
    result.put("currentPage", pageResult.getNumber());
    result.put("totalItems", pageResult.getTotalElements());
    result.put("totalPages", pageResult.getTotalPages());
    result.put("pageSize", pageResult.getSize());

    ApiResponse<Map<String, Object>> response = ApiResponse.<Map<String, Object>>builder()
            .code(200)
            .message("Danh sách kiến thức (phân trang)")
            .result(result)
            .build();

    return ResponseEntity.ok(response);
}
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<Kien_Thuc>>> searchKienThuc(@RequestParam String keyword) {
        List<Kien_Thuc> result = kienThucService.searchKienThuc(keyword);

        ApiResponse<List<Kien_Thuc>> response = ApiResponse.<List<Kien_Thuc>>builder()
                .code(200)
                .message("Tìm kiếm thành công")
                .result(result)
                .build();

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public Kien_Thuc getKienThuc(@PathVariable("id") Long id) {
        return kienThucService.getKienThuc(id);
    }

    @PutMapping("/{id}")
    Kien_Thuc updateKienThuc(@PathVariable Long id, @RequestBody KienThucUpdateRequest request){
        return kienThucService.updateKienThuc(id,request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteKienThuc(@PathVariable Long id){
        kienThucService.deleteKienThuc(id);
        ApiResponse<Void> response = ApiResponse.<Void>builder()
                .code(200)
                .message("Đã xóa kiến thức")
                .build();
        return ResponseEntity.ok(response);
    }


}
