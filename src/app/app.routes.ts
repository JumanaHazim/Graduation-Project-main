import { Routes } from '@angular/router';

import { Login } from './core/auth/login/login';
import { Register } from './core/auth/register/register';
import { ForgetPassword } from './core/auth/forget-password/forget-password';
import { ResetPassword } from './core/auth/reset-password/reset-password';
import { ResetSuccess } from './core/auth/reset-success/reset-success';
import { CheckEmail } from './core/auth/check-email/check-email';
import { Main } from './feature/main/main';
import { AISmartRoom } from './feature/sidebar-pages/ai-smart-room/ai-smart-room';
import { AskAI } from './feature/sidebar-pages/ask-ai/ask-ai';
import { Favorites } from './feature/sidebar-pages/favorites/favorites';
import { ManualDesigner } from './feature/sidebar-pages/manual-designer/manual-designer';
import { Messages } from './feature/sidebar-pages/messages/messages';
import { MyBookings } from './feature/sidebar-pages/my-bookings/my-bookings';
import { Profile } from './feature/sidebar-pages/profile/profile';
import { Properties } from './feature/sidebar-pages/properties/properties';
import { Settings } from './feature/sidebar-pages/settings/settings';
import { Notfound } from './feature/main/notfound/notfound';
import { SidebarLayout } from './layout/sidebar-layout/sidebar-layout';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Main },

  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'forget-password', component: ForgetPassword },
  { path: 'reset-password', component: ResetPassword },
  { path: 'reset-success', component: ResetSuccess },
  { path: 'check-email', component: CheckEmail },

  {
    path: '',
    component: SidebarLayout,
    children: [
      { path: 'properties', component: Properties },
      { path: 'favorites', component: Favorites },
      { path: 'messages', component: Messages },
      { path: 'ai-smart-room', component: AISmartRoom },
      { path: 'manual-designer', component: ManualDesigner },
      { path: 'ask-ai', component: AskAI },
      { path: 'my-bookings', component: MyBookings },
      { path: 'profile', component: Profile },
      { path: 'settings', component: Settings },
    ],
  },

  {
    path: '**',
    component: Notfound,
  },
];
