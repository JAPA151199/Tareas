import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import {
  getPersons,
  getPersonById,
  createPerson,
  updatePerson,
  deletePerson,
} from '../services/personsApi';

const PersonManager = () => {
  const [person, setPerson] = useState({ name: '', address: '', phone: '' });
  const [persons, setPersons] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getPersonById(id).then((data) => {
        setPerson(data);
        setShowForm(true);
      });
    }
  }, [id]);

  const fetchPersons = async () => {
    const data = await getPersons();
    setPersons(data);
  };

  useEffect(() => {
    fetchPersons();
  }, []);

  const handleChange = (e) => {
    setPerson({ ...person, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    const phoneRegex = /^[2578]\d{7}$/;

    if (!nameRegex.test(person.name)) {
      Swal.fire('Error', 'El nombre solo debe contener letras y espacios.', 'error');
      return false;
    }

    if (!phoneRegex.test(person.phone)) {
      Swal.fire('Error', 'El número debe tener 8 dígitos y comenzar con 2, 5, 7 u 8.', 'error');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    if (id) {
      await updatePerson(id, person);
      Swal.fire('Éxito', 'Persona actualizada', 'success');
    } else {
      await createPerson(person);
      Swal.fire('Éxito', 'Persona creada', 'success');
    }

    setPerson({ name: '', address: '', phone: '' });
    fetchPersons();
    setShowForm(false);
    navigate('/');
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: '¿Eliminar?',
      text: 'No podrás revertir esto',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
    });

    if (result.isConfirmed) {
      await deletePerson(id);
      fetchPersons();
    }
  };

  return (
    <div style={{
      padding: '2rem',
      backgroundColor: '#f3e8ff',
      minHeight: '100vh',
      fontFamily: 'Inter, sans-serif',
      color: '#2d0c57'
    }}>
      {showForm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backdropFilter: 'blur(6px)',
          backgroundColor: 'rgba(124, 58, 237, 0.1)',
          zIndex: 999,
        }} />
      )}

      {showForm && (
        <div className="modal-fade-in" style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: '#ffffff',
          padding: '2rem',
          boxShadow: '0 0 20px rgba(124, 58, 237, 0.3)',
          borderRadius: '16px',
          zIndex: 1000,
          minWidth: '320px',
          fontFamily: 'Inter, sans-serif'
        }}>
          <form onSubmit={handleSubmit}>
            <h2 style={{
              fontFamily: 'Playfair Display, serif',
              color: '#4c1d95',
              marginBottom: '1rem'
            }}>{id ? 'Editar Persona' : 'Crear Persona'}</h2>
            <div style={{ marginBottom: '1rem' }}>
              <label>Nombre:</label><br />
              <input
                type="text"
                name="name"
                value={person.name}
                onChange={handleChange}
                required
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Dirección:</label><br />
              <input
                type="text"
                name="address"
                value={person.address}
                onChange={handleChange}
                required
              />
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label>Teléfono:</label><br />
              <input
                type="text"
                name="phone"
                value={person.phone || ''}
                onChange={handleChange}
                required
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button type="submit">{id ? 'Actualizar' : 'Crear'}</button>
              <button type="button" onClick={() => {
                setShowForm(false);
                setPerson({ name: '', address: '', phone: '' });
                if (id) navigate('/');
              }} style={{
                background: '#ede9fe',
                color: '#4c1d95'
              }}>Cancelar</button>
            </div>
          </form>
        </div>
      )}

      <h2 style={{
        fontFamily: 'Playfair Display, serif',
        color: '#4c1d95',
        marginBottom: '1rem'
      }}>Lista de Personas</h2>
      <button onClick={() => setShowForm(true)}>Agregar Persona</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Dirección</th>
            <th>Teléfono</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {persons.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.address}</td>
              <td>{p.phone}</td>
              <td>
                <button onClick={() => navigate(`/edit/${p.id}`)} style={{
                  background: '#c4b5fd',
                  color: '#4c1d95',
                  marginRight: '6px'
                }}>Editar</button>
                <button onClick={() => handleDelete(p.id)} style={{
                  background: '#f5f3ff',
                  color: '#7c3aed'
                }}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PersonManager;