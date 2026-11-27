import { createFileRoute, Outlet } from '@tanstack/react-router';
export const Route = createFileRoute('/70-frases')({ component: BookLayout });
function BookLayout() { return <Outlet />; }
