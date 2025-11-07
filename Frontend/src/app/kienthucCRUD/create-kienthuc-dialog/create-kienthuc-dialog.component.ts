import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { KienThucCreationRequest } from 'api-docs';

@Component({
  selector: 'create-kienthuc-dialog',
  templateUrl: './create-kienthuc-dialog.component.html',
  styleUrls: ['./create-kienthuc-dialog.component.scss'],
})
export class CreateKienthucDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CreateKienthucDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { kienthuc: KienThucCreationRequest }
  ) {
    const kt = data?.kienthuc || {};
    this.form = this.fb.group({
      tenKienThuc: [kt.tenKienThuc || ''],
      moTa: [kt.moTa || ''],
      ngayGioBatDau: [kt.ngayGioBatDau || ''],
      ngayGioKetThuc: [kt.ngayGioKetThuc || ''],
      coThich: [kt.coThich ?? false],
      doHungThu: [kt.doHungThu || ''],
      danhGia: [kt.danhGia || ''],
    });
  }
  save(): void {
    if (this.form.invalid) return;

    const raw = this.form.value;

    const payload = {
      ...raw,
      coThich: !!raw.coThich, // ép kiểu boolean
      doHungThu:
        typeof raw.doHungThu === 'object' ? raw.doHungThu.value : raw.doHungThu, // mặc định enum
      ngayGioBatDau: raw.ngayGioBatDau
        ? new Date(raw.ngayGioBatDau).toISOString()
        : null,
      ngayGioKetThuc: raw.ngayGioKetThuc
        ? new Date(raw.ngayGioKetThuc).toISOString()
        : null,
    };

    console.log('Payload gửi lên:', payload); // 👉 kiểm tra trên console
    this.dialogRef.close(payload);
  }

  cancel(): void {
    this.dialogRef.close();
  }
  readonly doHungThuOptions = [
    { value: 'HATE', label: 'Rất ghét' },
    { value: 'NORMAL', label: 'Bình thường' },
    { value: 'LIKE', label: 'Thích' },
    { value: 'INTERESTED', label: 'Quan tâm' },
    { value: 'LOVE', label: 'Yêu thích' },
  ];
  readonly coThichOptions = [
    { value: 'true', label: 'Có' },
    { value: 'false', label: 'Không' },
  ];
}
