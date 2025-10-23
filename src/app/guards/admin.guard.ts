import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if user is logged in and is admin
  if (authService.isAdmin()) {
    return true;
  }

  // If logged in but not admin
  if (authService.isLoggedIn()) {
    alert('Chỉ có tài khoản Admin mới được truy cập trang này!');
    router.navigate(['/']);
    return false;
  }

  // Not logged in at all
  alert('Bạn cần đăng nhập với tài khoản Admin để truy cập trang này!');
  router.navigate(['/login']);
  return false;
};

