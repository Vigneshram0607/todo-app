import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  isLoggedIn: boolean = true;

  constructor(private router: Router){}

  canActivate(): boolean {
    if(this.isLoggedIn){ 
      return true;
    }
    this.router.navigate(['/unauthorised-user']);
    return false;;
  }
  
}
