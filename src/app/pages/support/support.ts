import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { Router } from '@angular/router';

interface DashboardCard {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  route?: string;
  mode?: string;
}

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    NzLayoutModule
  ],
  templateUrl: './support.html',
  styleUrl: './support.css',
})
export class Support {
  constructor(
    private router: Router,
  ) {
  }

  cards: DashboardCard[] = [
    {
      id: 'unit',
      title: 'Unit',
      subtitle: 'Management',
      icon: 'setting',
      route: '/unit',
      mode: 'unit-management'
    },
    {
      id: 'subscription',
      title: 'Subscription',
      subtitle: 'Management',
      route: '/subscription',
      icon: 'rocket',
      mode: 'subscription-management'
    },
    {
      id: 'payment&invoice',
      title: 'Payment & Invoice',
      subtitle: 'Management',
      route: '/payment-invoice',
      icon: 'dollar',
      mode: 'payment-management'
    },
    {
      id: 'monitoring',
      title: 'Monitoring',
      icon: 'pie-chart',
      route: '/monitor',
      mode: 'monitoring-management'
    },
    {
      id: 'customer',
      title: 'Customer',
      subtitle: 'Management',
      route: '/customer',
      icon: 'user',
      mode: 'customer-management'
    }
  ];

  onCardClick(card: DashboardCard) {
    if (card.mode) {

      if (card.route) {
        this.router.navigate([card.route]);
      }
    } else {
      console.log('card clicked', card);
    }
  }
}