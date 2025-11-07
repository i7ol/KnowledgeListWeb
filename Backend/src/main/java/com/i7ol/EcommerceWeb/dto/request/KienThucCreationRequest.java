package com.i7ol.EcommerceWeb.dto.request;

import com.i7ol.EcommerceWeb.enums.InterestLevel;
import converter.BooleanToNumberConverter;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.time.LocalDate;
import java.time.OffsetDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class KienThucCreationRequest {
    String tenKienThuc;
    String moTa;
    OffsetDateTime ngayGioBatDau;
    OffsetDateTime ngayGioKetThuc;
    Boolean coThich = false;
    InterestLevel doHungThu = InterestLevel.NORMAL;
    Integer danhGia;

}
