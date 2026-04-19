import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Dumbbell, Users, Target, CheckSquare, ShoppingBag } from 'lucide-react';

export default function BottomNav() {
  const links = [
    { to: "/", icon: <Home />, label: "Home" },
    { to: "/workout", icon: <Dumbbell />, label: "Workout" },
    { to: "/squad", icon: <Users />, label: "Squad" },
    { to: "/challenges", icon: <Target />, label: "Challenges" },
    { to: "/goals", icon: <CheckSquare />, label: "Goals" },
    { to: "/store", icon: <ShoppingBag />, label: "Store" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-bg-dark border-t border-border p-2 z-50">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => 
              `flex flex-col items-center p-2 rounded-lg transition-colors ${isActive ? 'text-accent-green' : 'text-text-secondary hover:text-text-primary'}`
            }
          >
            {React.cloneElement(link.icon, { className: 'w-6 h-6 mb-1' })}
            <span className="text-[10px] uppercase font-bold tracking-wider">{link.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
