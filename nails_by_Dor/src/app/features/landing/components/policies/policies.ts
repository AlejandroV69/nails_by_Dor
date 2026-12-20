import { Component, signal } from '@angular/core';
import { POLICIES } from '../../../../core/data/policies.data';

@Component({
  selector: 'app-policies',
  imports: [],
  templateUrl: './policies.html',
  styleUrl: './policies.css',
})
export class Policies {
  protected readonly policies = signal(POLICIES);
  protected readonly openId = signal<string | null>(null);

  protected toggle(id:string): void{
    this.openId.set(this.openId()=== id ? null:id);
  }
}
