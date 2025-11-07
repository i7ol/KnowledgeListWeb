package com.i7ol.EcommerceWeb.entity;

import com.i7ol.EcommerceWeb.enums.InterestLevel;
import converter.BooleanToNumberConverter;
import jakarta.persistence.*;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.time.OffsetDateTime;

@Entity
@Table(name = "kien_thuc")
@FieldDefaults(level = AccessLevel.PRIVATE)
@NoArgsConstructor
@AllArgsConstructor
@Data
@Builder
public class Kien_Thuc {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;

    @Column(name = "ten_kien_thuc", nullable = false, length = 255)
    String tenKienThuc;

    @Lob
    @Column(name = "mo_ta")
    String moTa;

    @Column(name = "ngay_gio_bat_dau")
    OffsetDateTime ngayGioBatDau;

    @Column(name = "ngay_gio_ket_thuc")
    OffsetDateTime ngayGioKetThuc;

    @Convert(converter = BooleanToNumberConverter.class)
    @Column(name = "co_thich", nullable = false)
    Boolean coThich = false;

    @Enumerated(EnumType.STRING)
    @Column(name = "do_hung_thu", nullable = false, length = 20)
    InterestLevel doHungThu = InterestLevel.NORMAL;

    @Column(name = "danh_gia")
    Integer danhGia;

    @Column(name = "created_at", updatable = false)
    OffsetDateTime createdAt;

    @Column(name = "updated_at")
    OffsetDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = OffsetDateTime.now();
        this.updatedAt = OffsetDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = OffsetDateTime.now();
    }
}
