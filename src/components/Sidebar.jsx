/**
 * Componente: Sidebar (Navegación Lateral Dinámica).
 * 
 * Este componente actúa como el menú principal del sistema TechPOS.
 * Utiliza 'NavLink' de react-router-dom para gestionar el estado activo de las rutas,
 * permitiendo al usuario identificar visualmente en qué sección se encuentra.
 * 
 * La estructura está organizada por módulos que corresponden a los RF del proyecto.
 * 
 * @author Danid Vallejos
 * @version 1.1
 */
import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="sidebar">
      {/* 1. Branding del Sistema */}
      <div className="logo">
        <h2>🔧 TechPOS</h2>
        <p>Sistema de Reparaciones</p>
      </div>

      {/* 2. Menú de Navegación Organizado por Módulos */}
      <nav className="menu">
        <ul>
          {/* Dashboard General */}
          <li>
            <NavLink to="/dashboard" activeClassName="active">
              📊 Dashboard
            </NavLink>
          </li>

          {/* Módulo de Operaciones: Gestión del flujo de trabajo de reparaciones */}
          <li className="menu-section">📋 GESTIÓN PRINCIPAL</li>
          <li><NavLink to="/reparaciones">🔧 Reparaciones (RF-02)</NavLink></li>
          <li><NavLink to="/presupuestos">💰 Presupuestos (RF-13)</NavLink></li>
          <li><NavLink to="/clientes">👥 Clientes (RF-09)</NavLink></li>
          <li><NavLink to="/dispositivos">📱 Dispositivos (RF-16)</NavLink></li>
          <li><NavLink to="/facturas">📄 Facturas (RF-03)</NavLink></li>
          <li><NavLink to="/pagos">💵 Pagos (RF-18)</NavLink></li>

          {/* Módulo de Logística: Control de almacén y suministros */}
          <li className="menu-section">📦 INVENTARIO & PROVEEDORES</li>
          <li><NavLink to="/inventario">📦 Inventario (RF-01)</NavLink></li>
          <li><NavLink to="/proveedores">🏢 Proveedores (RF-14)</NavLink></li>
          <li><NavLink to="/alertas">⚠️ Alertas (RF-06)</NavLink></li>

          {/* Módulo Administrativo: Control de seguridad y auditoría */}
          <li className="menu-section">📈 ADMINISTRACIÓN</li>
          <li><NavLink to="/usuarios">👤 Usuarios (RF-05)</NavLink></li>
          <li><NavLink to="/configuracion">⚙️ Configuración (RF-10)</NavLink></li>
          <li><NavLink to="/auditoria">📋 Auditoría (RF-15)</NavLink></li>

          {/* Acceso Externo: Consulta de estado para clientes finales */}
          <li className="menu-section">🔍 PÚBLICO</li>
          <li><NavLink to="/consulta-publica">🔍 Consulta Pública (RF-11)</NavLink></li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;