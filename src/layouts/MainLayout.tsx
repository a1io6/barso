import { Outlet } from 'react-router-dom';

export function MainLayout() {
  return (
    <div className="app-shell bg-white text-[#1F2937]">
      <Outlet />
    </div>
  );
}
