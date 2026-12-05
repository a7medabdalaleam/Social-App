import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
  standalone: true,
})
export class SearchPipe implements PipeTransform {
  transform(arr: any[], klam: string): any[] {
    return arr.filter((friend) => friend.name.toLowerCase().includes(klam.toLowerCase()));
  }
}
