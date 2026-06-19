import { Routes } from '@angular/router';
import { Support } from './pages/support/support';
import { WavesSidebar } from './components/waves-sidebar/waves-sidebar'
import { UnitSidebar } from './components/unit-sidebar/unit-sidebar';
import { Unit } from './pages/unit/unit';
export const routes: Routes = [

  {
    path: "",
    component: WavesSidebar,
    children: [
      { path: "support", component: Support }
    ]
  },
  {
    path: 'unit',
    component: UnitSidebar,
    children: [
      { path: ":issueId", component: Unit }
    ]
  },

];
