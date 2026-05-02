/**
 * Componente Dashboard (Panel de Control Principal).
 * 
 * Centraliza la visualización de métricas críticas (KPIs) y proporciona 
 * acceso rápido a las funcionalidades principales del sistema TechPOS.
 * Implementa seguridad a nivel de vista y personalización de interfaz según el rol.
 * 
 * @author Danid Vallejos
 * @version 1.1
 */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  /**
   * Estado para almacenar los indicadores del sistema (KPIs).
   * Estos datos permiten una toma de decisiones rápida para el administrador y técnicos.
   */
  const [dashboardData, setDashboardData] = useState({
    reparacionesActivas: 0,
    stockBajo: 0,
    garantias: 0,
    dispositivos: 0,
  });

  useEffect(() => {
    // Recuperación de la sesión desde el almacenamiento local
    const stored = localStorage.getItem('user');
    
    // 1. Verificación de Seguridad: Redirección forzada si no hay sesión activa
    if (!stored) {
      navigate('/login');
      return;
    }

    const user = JSON.parse(stored);
    setUserData(user);

    /**
     * Carga de estadísticas desde el servidor.
     * Actualmente simula la respuesta de la base de datos para la versión 1.1.
     */
    const cargarEstadisticas = async () => {
      try {
        setLoading(true);
        
        // Simulación de datos que serán consumidos mediante Axios en la siguiente fase
        setDashboardData({
          reparacionesActivas: 12,
          stockBajo: 3,
          garantias: 5,
          dispositivos: 47, // Relacionado con el Requisito Funcional RF-16
        });
      } catch (err) {
        console.error("Error al cargar KPIs:", err);
      } finally {
        setLoading(false);
      }
    };

    cargarEstadisticas();
  }, [navigate]);

  // Evita el renderizado de contenido si la sesión aún no ha sido validada
  if (!userData) return null; 

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f7f6' }}>
      {/* Componentes de estructura global (Layout) */}
      <Sidebar />
      <div className="main-content" style={{ flex: 1 }}>
        <TopBar user={userData.nombre} rol={userData.rol} />
        
        <div className="content-wrapper">
          {/* Sección de Bienvenida Personalizada */}
          <div className="dashboard-welcome">
            <h2>Bienvenido de nuevo, {userData.nombre}</h2>
            <p>Panel de control - Rol: <strong>{userData.rol.toUpperCase()}</strong></p>
          </div>

          {/* 
              GRID DE KPIs:
              Muestra resúmenes visuales de los módulos de Reparaciones, Inventario y Garantías.
          */}
          <div className="kpi-grid">
            {/* KPI: Reparaciones pendientes de servicio técnico */}
            <div className="kpi-card pendientes" onClick={() => navigate('/reparaciones')}>
              <div className="kpi-icon">🔧</div>
              <div className="kpi-info">
                <h3>REPARACIONES ACTIVAS</h3>
                <div className="kpi-value">{dashboardData.reparacionesActivas}</div>
              </div>
              <span className="kpi-link">Ver órdenes →</span>
            </div>

            {/* KPI: Alertas de stock para repuestos críticos */}
            <div className="kpi-card stock" onClick={() => navigate('/alertas')}>
              <div className="kpi-icon">⚠️</div>
              <div className="kpi-info">
                <h3>ALERTA STOCK BAJO</h3>
                <div className="kpi-value">{dashboardData.stockBajo}</div>
              </div>
              <span className="kpi-link">Revisar inventario →</span>
            </div>

            {/* KPI: Seguimiento de garantías vigentes */}
            <div className="kpi-card garantia" onClick={() => navigate('/alertas')}>
              <div className="kpi-icon">📅</div>
              <div className="kpi-info">
                <h3>GARANTÍAS POR EXPIRAR</h3>
                <div className="kpi-value">{dashboardData.garantias}</div>
              </div>
              <span className="kpi-link">Revisar garantías →</span>
            </div>

            {/* KPI: Control de inventario de dispositivos (RF-16) */}
            <div className="kpi-card dispositivos" onClick={() => navigate('/dispositivos')}>
              <div className="kpi-icon">📱</div>
              <div className="kpi-info">
                <h3>DISPOSITIVOS (RF-16)</h3>
                <div className="kpi-value">{dashboardData.dispositivos}</div>
              </div>
              <span className="kpi-link">Gestionar todos →</span>
            </div>
          </div>

          {/* 
              SECCIÓN DE ACCIONES RÁPIDAS:
              Implementa renderización condicional para mostrar botones según los permisos del usuario.
          */}
          <div className="quick-actions" style={{ marginTop: '2rem' }}>
            <h3>Acciones Rápidas</h3>
            <div className="actions-container" style={{ display: 'flex', gap: '10px' }}>
               {/* Solo el Administrador puede ver la gestión de personal */}
               {userData.rol === 'administrador' && (
                 <button className="btn-primary" onClick={() => navigate('/usuarios')}>Gestionar Personal</button>
               )}
               
               {/* Técnicos y Administradores pueden registrar servicios */}
               {(userData.rol === 'tecnico' || userData.rol === 'administrador') && (
                 <button className="btn-primary" onClick={() => navigate('/reparaciones/nuevo')}>Nueva Reparación</button>
               )}
               
               <button className="btn-secondary" onClick={() => navigate('/reportes')}>Generar Reporte</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;