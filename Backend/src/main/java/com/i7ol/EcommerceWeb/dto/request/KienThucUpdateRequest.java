package com.i7ol.EcommerceWeb.dto.request;

import com.i7ol.EcommerceWeb.enums.InterestLevel;
import lombok.*;
import lombok.experimental.FieldDefaults;

import java.time.OffsetDateTime;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE)
public class KienThucUpdateRequest {
  String tenKienThuc;
  String moTa;
  OffsetDateTime ngayGioBatDau;
  OffsetDateTime ngayGioKetThuc;
  Boolean coThich = false;
  InterestLevel doHungThu = InterestLevel.NORMAL;
  Integer danhGia;
  OffsetDateTime updatedAt;


}
