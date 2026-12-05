import { Routes } from '@angular/router';
import { AuthlayoutComponent } from './layouts/authlayout/authlayout.component';
import { LoginComponent } from './features/login/login.component';
import { RegisterComponent } from './features/register/register.component';
import { MainlayoutComponent } from './layouts/mainlayout/mainlayout.component';
import { TimelineComponent } from './features/timeline/timeline.component';
import { ProfileComponent } from './features/profile/profile.component';
import { DetailsComponent } from './features/details/details.component';
import { NotfoundComponent } from './features/notfound/notfound.component';
import { NotificationComponent } from './features/notification/notification.component';
import { ChangpasswordComponent } from './features/changpassword/changpassword.component';
import { PostsComponent } from './features/timeline/components/posts/posts.component';
import { guestGuard } from './core/auth/guards/guest.guard';
import { authGuard } from './core/auth/guards/auth.guard';
import { CoumuityComponent } from './features/timeline/components/coumuity/coumuity.component';
import { UserprofileComponent } from './features/userprofile/userprofile.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    component: AuthlayoutComponent,
    canActivate: [guestGuard],
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'register', component: RegisterComponent },
    ],
  },
  {
    path: '',
    component: MainlayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        component: TimelineComponent,
        children: [
          { path: 'timeline-Feed', component: PostsComponent },
          { path: 'Community', component: CoumuityComponent },
        ],
      },
      { path: 'profile', component: ProfileComponent },
      { path: 'details/:id', component: DetailsComponent },
      { path: 'userprofile/:id', component: UserprofileComponent },
      { path: 'notifiaction', component: NotificationComponent },
      { path: 'changepassword', component: ChangpasswordComponent },
    ],
  },
  { path: '**', redirectTo: 'notfound' },
  { path: 'notfound', component: NotfoundComponent },
];
