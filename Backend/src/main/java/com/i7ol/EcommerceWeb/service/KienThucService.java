package com.i7ol.EcommerceWeb.service;

import com.i7ol.EcommerceWeb.dto.request.KienThucCreationRequest;
import com.i7ol.EcommerceWeb.dto.request.KienThucUpdateRequest;
import com.i7ol.EcommerceWeb.entity.Kien_Thuc;
import com.i7ol.EcommerceWeb.exception.AppException;
import com.i7ol.EcommerceWeb.exception.ErrorCode;
import com.i7ol.EcommerceWeb.repository.KienThucRepository;
import lombok.AccessLevel;
import lombok.experimental.FieldDefaults;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.util.List;

@Service
@FieldDefaults(level = AccessLevel.PRIVATE)
public class KienThucService {
    @Autowired
    KienThucRepository kienThucRepository;

    @PreAuthorize("hasRole('ADMIN')")
public Kien_Thuc createKienThuc(KienThucCreationRequest request){
    Kien_Thuc kien_thuc = new Kien_Thuc();

    kien_thuc.setTenKienThuc(request.getTenKienThuc());
    kien_thuc.setMoTa(request.getMoTa());
    kien_thuc.setNgayGioBatDau(request.getNgayGioBatDau());
    kien_thuc.setNgayGioKetThuc(request.getNgayGioKetThuc());
    kien_thuc.setCoThich(request.getCoThich());
    kien_thuc.setDoHungThu(request.getDoHungThu());
    kien_thuc.setDanhGia(request.getDanhGia());
    kien_thuc.setCreatedAt(OffsetDateTime.now());
    kien_thuc.setUpdatedAt(OffsetDateTime.now());

    return kienThucRepository.save(kien_thuc);
}

    public List<Kien_Thuc> searchKienThuc(String keyword) {
        System.out.println(">>> Keyword nhận được: " + keyword);
        try {
            if (keyword == null || keyword.trim().isEmpty()) {
                return kienThucRepository.findAll();
            }
            return kienThucRepository.searchKienThuc(keyword.trim().toLowerCase());
        } catch (Exception e) {
            e.printStackTrace();
            throw new AppException(ErrorCode.UNCATEGORIZED);
        }
    }

    public Page<Kien_Thuc> getKienThucPage(int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        return kienThucRepository.findAll(pageable);
    }
    public List<Kien_Thuc> getAllKienThuc(){
        return kienThucRepository.findAll();
    }

    public Kien_Thuc getKienThuc(Long id){
            return kienThucRepository.findById(id)
                    .orElseThrow(()->new AppException(ErrorCode.KIENTHUC_NOT_FOUND));
    }
    @PreAuthorize("hasRole('ADMIN')")
    public Kien_Thuc updateKienThuc(Long id,KienThucUpdateRequest request){
        Kien_Thuc kien_thuc = getKienThuc(id);

        kien_thuc.setTenKienThuc(request.getTenKienThuc());
        kien_thuc.setMoTa(request.getMoTa());
        kien_thuc.setNgayGioBatDau(request.getNgayGioBatDau());
        kien_thuc.setNgayGioKetThuc(request.getNgayGioKetThuc());
        kien_thuc.setCoThich(request.getCoThich());
        kien_thuc.setDoHungThu(request.getDoHungThu());
        kien_thuc.setDanhGia(request.getDanhGia());

        kien_thuc.setUpdatedAt(OffsetDateTime.now());

        return kienThucRepository.save(kien_thuc);
    }
    @PreAuthorize("hasRole('ADMIN')")
public void deleteKienThuc(Long id){
     kienThucRepository.deleteById(id);
}

}
