import { useState, useEffect } from 'react';
import { reservaService, mesaService } from '../services/api';

const Reservas = () => {
  const [reservas, setReservas] = useState([]);
  const [mesas, setMesas] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    fecha_reserva: '',
    hora: '',
    cantidad_personas: '',
    estado: 'RESERVADO',
    mesa: '',
    observacion: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    setLoading(true);
    setError('');
    
    try {
      console.log('=== Iniciando carga de datos ===');
      
 
      console.log('Cargando mesas...');
      const mesasResponse = await mesaService.getAll();
      console.log('Respuesta de mesas:', mesasResponse);
      
      if (mesasResponse && mesasResponse.data) {
        console.log('Mesas recibidas:', mesasResponse.data);
        setMesas(mesasResponse.data);
      } else {
        console.warn('No se recibieron datos de mesas');
        setMesas([]);
      }
      
   
      console.log('Cargando reservas...');
      const reservasResponse = await reservaService.getAll();
      console.log('Respuesta de reservas:', reservasResponse);
      
      if (reservasResponse && reservasResponse.data) {
        console.log('Reservas recibidas:', reservasResponse.data);
        setReservas(reservasResponse.data);
      } else {
        console.warn('No se recibieron datos de reservas');
        setReservas([]);
      }
      
      console.log('=== Carga completada ===');
      
    } catch (error) {
      console.error('=== ERROR AL CARGAR DATOS ===');
      console.error('Error completo:', error);
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
      console.error('Error code:', error.code);
      console.error('Error response:', error.response);
      
      let errorMsg = 'Error al cargar los datos. ';
      
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        errorMsg += 'No se puede conectar con el servidor backend. Verifica que Django esté corriendo en http://localhost:8000';
      } else if (error.code === 'ECONNABORTED') {
        errorMsg += 'Tiempo de espera agotado. El servidor está tardando mucho en responder.';
      } else if (error.response) {
        errorMsg += `Error del servidor (${error.response.status}): ${error.response.statusText}`;
        if (error.response.data) {
          errorMsg += ` - ${JSON.stringify(error.response.data)}`;
        }
      } else {
        errorMsg += error.message;
      }
      
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (editingId) {
        await reservaService.update(editingId, formData);
      } else {
        await reservaService.create(formData);
      }
      await cargarDatos();
      resetForm();
    } catch (error) {
      console.error('Error al guardar:', error);
      
      let errorMsg = 'Error al guardar la reserva. ';
      
      if (error.response && error.response.data) {
        const errorData = error.response.data;
        

        if (typeof errorData === 'object') {
          errorMsg += Object.entries(errorData)
            .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : value}`)
            .join('. ');
        } else {
          errorMsg += errorData;
        }
      } else {
        errorMsg += error.message;
      }
      
      setError(errorMsg);
    }
  };

  const handleEdit = (reserva) => {
    setFormData({
      nombre: reserva.nombre,
      telefono: reserva.telefono,
      fecha_reserva: reserva.fecha_reserva,
      hora: reserva.hora,
      cantidad_personas: reserva.cantidad_personas,
      estado: reserva.estado,
      mesa: reserva.mesa,
      observacion: reserva.observacion || ''
    });
    setEditingId(reserva.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar esta reserva?')) {
      try {
        await reservaService.delete(id);
        await cargarDatos();
      } catch (error) {
        console.error('Error al eliminar:', error);
        setError('Error al eliminar la reserva');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      telefono: '',
      fecha_reserva: '',
      hora: '',
      cantidad_personas: '',
      estado: 'RESERVADO',
      mesa: '',
      observacion: ''
    });
    setEditingId(null);
    setShowForm(false);
    setError('');
  };

  const getEstadoBadgeClass = (estado) => {
    const classes = {
      'RESERVADO': 'bg-primary',
      'COMPLETADA': 'bg-success',
      'ANULADA': 'bg-danger',
      'NO_ASISTEN': 'bg-warning'
    };
    return classes[estado] || 'bg-secondary';
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-3">Cargando datos del sistema...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Sistema de Reservas</h1>
        <div>
          <button
            className="btn btn-secondary me-2"
            onClick={cargarDatos}
            disabled={loading}
          >
             Recargar
          </button>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
            disabled={mesas.length === 0}
          >
            {showForm ? 'Cancelar' : 'Nueva Reserva'}
          </button>
        </div>
      </div>

      
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="card text-center" style={{background: 'linear-gradient(135deg, #667eea, #764ba2)'}}>
            <div className="card-body text-white">
              <h2 className="mb-0" style={{fontSize: '2.5rem', fontWeight: 'bold'}}>{mesas.length}</h2>
              <p className="mb-0" style={{fontSize: '0.9rem', opacity: 0.9}}> Mesas Disponibles</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card text-center" style={{background: 'linear-gradient(135deg, #00b894, #00cec9)'}}>
            <div className="card-body text-white">
              <h2 className="mb-0" style={{fontSize: '2.5rem', fontWeight: 'bold'}}>{reservas.length}</h2>
              <p className="mb-0" style={{fontSize: '0.9rem', opacity: 0.9}}> Reservas Totales</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card text-center" style={{background: 'linear-gradient(135deg, #fdcb6e, #ffeaa7)'}}>
            <div className="card-body" style={{color: '#2d3436'}}>
              <h2 className="mb-0" style={{fontSize: '2.5rem', fontWeight: 'bold'}}>
                {reservas.filter(r => r.estado === 'RESERVADO').length}
              </h2>
              <p className="mb-0" style={{fontSize: '0.9rem', opacity: 0.8}}> Reservas Activas</p>
            </div>
          </div>
        </div>
      </div>

      {mesas.length === 0 && (
        <div className="alert alert-warning">
          <strong> No hay mesas disponibles.</strong> 
          <p className="mb-0">
            Por favor, crea mesas en el <a href="http://localhost:8000/admin" target="_blank" rel="noopener noreferrer">Panel de Administración de Django</a> antes de crear reservas.
          </p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          <strong>Error:</strong> {error}
          <button type="button" className="btn-close" onClick={() => setError('')}></button>
        </div>
      )}

      {showForm && (
        <div className="card mb-4">
          <div className="card-header">
            <h5>{editingId ? 'Editar Reserva' : 'Nueva Reserva'}</h5>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Nombre *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Teléfono *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Fecha *</label>
                  <input
                    type="date"
                    className="form-control"
                    name="fecha_reserva"
                    value={formData.fecha_reserva}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Hora *</label>
                  <input
                    type="time"
                    className="form-control"
                    name="hora"
                    value={formData.hora}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-4 mb-3">
                  <label className="form-label">Cantidad de Personas *</label>
                  <input
                    type="number"
                    className="form-control"
                    name="cantidad_personas"
                    value={formData.cantidad_personas}
                    onChange={handleInputChange}
                    min="1"
                    max="15"
                    required
                  />
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Mesa *</label>
                  <select
                    className="form-select"
                    name="mesa"
                    value={formData.mesa}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Seleccione una mesa</option>
                    {mesas.map(mesa => (
                      <option key={mesa.id} value={mesa.id}>
                        Mesa {mesa.numero} (Capacidad: {mesa.capacidad} personas)
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-4 mb-3">
                  <label className="form-label">Estado *</label>
                  <select
                    className="form-select"
                    name="estado"
                    value={formData.estado}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="RESERVADO">Reservado</option>
                    <option value="COMPLETADA">Completada</option>
                    <option value="ANULADA">Anulada</option>
                    <option value="NO_ASISTEN">No Asisten</option>
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Observaciones</label>
                <textarea
                  className="form-control"
                  name="observacion"
                  value={formData.observacion}
                  onChange={handleInputChange}
                  rows="3"
                  placeholder="Ingrese observaciones opcionales..."
                ></textarea>
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">
                   Guardar
                </button>
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                   Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h5>Lista de Reservas</h5>
        </div>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-striped table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Teléfono</th>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Personas</th>
                  <th>Mesa</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {reservas.length === 0 ? (
                  <tr>
                    <td colSpan="9" className="text-center py-4">
                      <p className="text-muted mb-0">No hay reservas registradas</p>
                    </td>
                  </tr>
                ) : (
                  reservas.map(reserva => (
                    <tr key={reserva.id}>
                      <td>{reserva.id}</td>
                      <td>{reserva.nombre}</td>
                      <td>{reserva.telefono}</td>
                      <td>{new Date(reserva.fecha_reserva + 'T00:00:00').toLocaleDateString('es-CL')}</td>
                      <td>{reserva.hora}</td>
                      <td>{reserva.cantidad_personas}</td>
                      <td>
                        {reserva.mesa_info ? (
                          `Mesa ${reserva.mesa_info.numero}`
                        ) : (
                          `Mesa #${reserva.mesa}`
                        )}
                      </td>
                      <td>
                        <span className={`badge ${getEstadoBadgeClass(reserva.estado)}`}>
                          {reserva.estado.replace('_', ' ')}
                        </span>
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEdit(reserva)}
                          title="Editar reserva"
                        >
                          Editar
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(reserva.id)}
                          title="Eliminar reserva"
                        >
                           Eliminar
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservas;