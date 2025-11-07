package com.i7ol.EcommerceWeb.repository;

import com.i7ol.EcommerceWeb.entity.Kien_Thuc;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface KienThucRepository extends JpaRepository<Kien_Thuc, Long> {
    @Query(value = """
        SELECT * FROM KIEN_THUC k
        WHERE LOWER(k.TEN_KIEN_THUC) LIKE LOWER('%' || :keyword || '%')
           OR LOWER(k.MO_TA) LIKE LOWER('%' || :keyword || '%')
    """, nativeQuery = true)
    List<Kien_Thuc> searchKienThuc(@Param("keyword") String keyword);



}
