import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  cartItemCount = 0;
  isMenuOpen = false;
  isLoggedIn = false;
  userEmail: string = '';
  isAdmin = false;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.cartService.getCart().subscribe(() => {
      this.cartItemCount = this.cartService.getItemCount();
    });

    this.authService.currentUser$.subscribe(user => {
      this.isLoggedIn = !!user;
      this.userEmail = user?.email || '';
      this.isAdmin = user?.role === 'admin';
    });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

  goToAdmin() {
    if (this.isAdmin) {
      this.router.navigate(['/admin']);
    }
  }

  logout() {
    if (confirm('Bạn có chắc muốn đăng xuất?')) {
      this.authService.logout();
      this.router.navigate(['/']);
    }
  }
}

