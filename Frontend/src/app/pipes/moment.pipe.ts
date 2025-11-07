import { Pipe, PipeTransform } from '@angular/core';
import * as moment from 'moment';

@Pipe({
  name: 'momentFormat',
})
export class MomentFormatPipe implements PipeTransform {
  transform(
    value: Date | string | undefined,
    format: string = 'YYYY-MM-DD'
  ): string {
    if (!value) return '';
    return moment(value).format(format);
  }
}
