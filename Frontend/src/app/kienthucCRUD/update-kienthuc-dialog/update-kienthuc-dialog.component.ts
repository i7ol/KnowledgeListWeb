import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { KienThucUpdateRequest } from 'api-docs';
import { AbstractControl, ValidatorFn } from '@angular/forms';


@Component({
  selector: 'app-update-kienthuc-dialog',
  templateUrl: './update-kienthuc-dialog.component.html',
  styleUrls: ['./update-kienthuc-dialog.component.scss'],
})
export class UpdateKienthucDialogComponent implements OnInit {
  form!: FormGroup;
  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<UpdateKienthucDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { kienThuc: KienThucUpdateRequest }
  ) {}
  dateRangeValidator: ValidatorFn = (group: AbstractControl) => {
    const start = group.get('ngayGioBatDau')?.value;
    const end = group.get('ngayGioKetThuc')?.value;
    if (!start || !end) return null; // nếu chưa nhập thì không báo lỗi
    return new Date(start) > new Date(end) ? { dateRangeInvalid: true } : null;
  };
  ngOnInit(): void {
    const kt = this.data.kienThuc || {};

    const formatDatetimeLocal = (value?: string): string => {
      if (!value) return '';
      const d = new Date(value);
      return isNaN(d.getTime()) // kiểm tra xem date có hợp lệ không
        ? ''
        : d.toISOString().slice(0, 16); // yyyy-MM-ddTHH:mm
    };
    const parseFromDDMMYYYY = (value?: string) => {
      if (!value) return '';
      const parts = value.split(/[/ :]/); // tách DD/MM/YYYY HH:mm
      if (parts.length < 5) return '';
      const [day, month, year, hour, minute] = parts.map(Number);
      const d = new Date(year, month - 1, day, hour, minute);
      return isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 16);
    };

    this.form = this.fb.group(
      {
        tenKienThuc: [kt.tenKienThuc || '', Validators.required],
        moTa: [kt.moTa || ''],
        ngayGioBatDau: [parseFromDDMMYYYY(kt.ngayGioBatDau)],
        ngayGioKetThuc: [parseFromDDMMYYYY(kt.ngayGioKetThuc)],

        coThich: [kt.coThich ?? false],
        doHungThu: [kt.doHungThu || '', Validators.required],
        danhGia: [
          kt.danhGia ?? 0,
          [Validators.required, Validators.min(0), Validators.max(100)],
        ],
      },
      { validators: this.dateRangeValidator }
    );
  }

  save(): void {
    if (this.form.invalid) return;

    const value = this.form.value;

    const result: KienThucUpdateRequest = {
      ...value,
      coThich: value.coThich,
      danhGia: Number(value.danhGia),
      ngayGioBatDau: value.ngayGioBatDau
        ? new Date(value.ngayGioBatDau).toISOString()
        : null,
      ngayGioKetThuc: value.ngayGioKetThuc
        ? new Date(value.ngayGioKetThuc).toISOString()
        : null,
    };

    this.dialogRef.close(result);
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
