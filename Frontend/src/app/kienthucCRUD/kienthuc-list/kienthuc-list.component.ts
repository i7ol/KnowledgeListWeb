import { KienThuc } from '../../../../api-docs/model/kienThuc';
import {
  Component,
  OnInit,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import * as moment from 'moment';
import { AuthService } from '../../auth/auth.service';
import { MatDialog } from '@angular/material/dialog';
import { LoginRequiredDialogComponent } from '../../auth/login/login-required-dialog/login-required-dialog.component';
import { CreateKienthucDialogComponent } from '../create-kienthuc-dialog/create-kienthuc-dialog.component';
import {
  KienThucControllerService,
  KienThucCreationRequest,
  ApiResponseKienThuc,
  KienThucUpdateRequest,
} from 'api-docs';
import { UpdateKienthucDialogComponent } from '../update-kienthuc-dialog/update-kienthuc-dialog.component';
import { ConfirmDialogComponent } from '../../confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'kienthuc-list',
  templateUrl: './kienthuc-list.component.html',
  styleUrls: ['./kienthuc-list.component.scss'],
})
export class KienthucListComponent implements OnInit, OnChanges {
  @Input() keyword: string = '';

  kienThucs: KienThuc[] = [];
  currentPage = 0;
  pageSize = 10;
  totalItems = 0;
  isSearching = false;

  readonly doHungThuOptions = [
    { value: 'HATE', label: 'Rất ghét' },
    { value: 'NORMAL', label: 'Bình thường' },
    { value: 'LIKE', label: 'Thích' },
    { value: 'INTERESTED', label: 'Quan tâm' },
    { value: 'LOVE', label: 'Yêu thích' },
  ];

  constructor(
    private kienThucControllerService: KienThucControllerService,
    private dialog: MatDialog,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.getAllKienThuc();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['keyword'] && this.keyword !== undefined) {
      this.onSearch(this.keyword);
    }
  }

  /** 🔍 Gọi khi nhập từ khóa ở header */
  onHeaderSearch(keyword: string) {
    this.keyword = keyword;
    this.onSearch(keyword);
  }

  /** 🔍 Tìm kiếm theo từ khóa */
  onSearch(keyword: string) {
    if (!keyword?.trim()) {
      this.isSearching = false;
      this.getAllKienThuc();
      return;
    }

    this.isSearching = true;
    this.kienThucControllerService.searchKienThuc(keyword).subscribe({
      next: (res: any) => {
        const data = res.result || [];
        this.kienThucs = this.formatKienThucList(data);
        this.totalItems = this.kienThucs.length;
      },
      error: (err) => console.error('Lỗi tìm kiếm:', err),
    });
  }

  /** 📄 Lấy danh sách tất cả kiến thức */
  private getAllKienThuc(page: number = 0): void {
    this.kienThucControllerService
      .getAllKienThuc(page, this.pageSize)
      .subscribe({
        next: (res: any) => {
          const data = res.result?.content || res.result || [];
          this.kienThucs = this.formatKienThucList(data);
          this.totalItems =
            res.result?.totalItems || res.result?.length || data.length;
        },
        error: (err: any) => console.error('Lỗi khi lấy danh sách:', err),
      });
  }

  /** 🧩 Format dữ liệu ngày tháng */
  private formatKienThucList(data: KienThuc[]): KienThuc[] {
    return data.map((k: KienThuc) => ({
      ...k,
      ngayGioBatDau: k.ngayGioBatDau
        ? moment(k.ngayGioBatDau).format('DD/MM/YYYY HH:mm')
        : '',
      ngayGioKetThuc: k.ngayGioKetThuc
        ? moment(k.ngayGioKetThuc).format('DD/MM/YYYY HH:mm')
        : '',
      createdAt: k.createdAt
        ? moment(k.createdAt).format('DD/MM/YYYY HH:mm')
        : '',
      updatedAt: k.updatedAt
        ? moment(k.updatedAt).format('DD/MM/YYYY HH:mm')
        : '',
    }));
  }

  /** 🧭 Xử lý phân trang */
  onPageChange(event: any): void {
    this.pageSize = event.pageSize;
    this.currentPage = event.pageIndex;
    this.getAllKienThuc(this.currentPage);
  }

  /** ➕ Tạo mới */
  createKT(): void {
    if (!this.authService.isLoggedIn()) {
      this.dialog.open(LoginRequiredDialogComponent, { maxWidth: '50vw' });
      return;
    }

    const dialogRef = this.dialog.open(CreateKienthucDialogComponent, {
      width: '600px',
      data: { kienthuc: {} },
    });

    dialogRef.afterClosed().subscribe((result: KienThucCreationRequest) => {
      if (!result) return;
      result.coThich ??= true;
      result.doHungThu ??= 'NORMAL';
      this.kienThucControllerService.createKienThuc(result).subscribe({
        next: () => this.getAllKienThuc(),
        error: (err: any) => console.error(err),
      });
    });
  }

  /** ✏️ Cập nhật */
  updateKT(id: number): void {
    if (!this.authService.isLoggedIn()) {
      this.dialog.open(LoginRequiredDialogComponent, { maxWidth: '90vw' });
      return;
    }

    const kienThucToEdit = this.kienThucs.find((u) => u.id === id);
    if (!kienThucToEdit) return;

    const dialogRef = this.dialog.open(UpdateKienthucDialogComponent, {
      maxWidth: '50vw',
      data: { kienThuc: kienThucToEdit },
    });

    dialogRef.afterClosed().subscribe((result: KienThucUpdateRequest) => {
      if (!result) return;
      this.kienThucControllerService.updateKienThuc(id, result).subscribe({
        next: () => {
          this.isSearching
            ? this.onSearch(this.keyword)
            : this.getAllKienThuc(this.currentPage);
        },
        error: (err: any) => console.error(err),
      });
    });
  }

  /** 🗑️ Xóa */
  deleteKT(id: number): void {
    if (!this.authService.isLoggedIn()) {
      this.dialog.open(LoginRequiredDialogComponent, { maxWidth: '90vw' });
      return;
    }

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '450px',
      data: { message: `Bạn có chắc chắn muốn xóa #${id}?` },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;
      this.kienThucControllerService.deleteKienThuc(id).subscribe({
        next: () => {
          this.isSearching
            ? this.onSearch(this.keyword)
            : this.getAllKienThuc(this.currentPage);
        },
        error: (err: any) => console.error(err),
      });
    });
  }

  /** 🔁 Map giá trị Hứng thú */
  mapDoHungThu(value: string | undefined): string {
    const opt = this.doHungThuOptions.find((o) => o.value === value);
    return opt ? opt.label : '-';
  }

  /** 🔢 Cấu hình cột */
  columns = [
    { key: 'tenKienThuc', label: 'Kiến thức' },
    { key: 'moTa', label: 'Mô tả' },
    { key: 'ngayGioBatDau', label: 'Ngày bắt đầu' },
    { key: 'ngayGioKetThuc', label: 'Ngày kết thúc' },
    { key: 'coThich', label: 'Thích' },
    { key: 'doHungThu', label: 'Hứng thú' },
    { key: 'danhGia', label: 'Đánh giá' },
    { key: 'createdAt', label: 'Ngày tạo' },
    { key: 'updatedAt', label: 'Ngày sửa' },
  ];
}
