import React, { createContext, useState, useEffect, useContext } from 'react';

const ReservaContext = createContext();

export function ReservaProvider({ children }) {
  const [reservas, setReservas] = useState([
    { 
      id: '1', 
      quadra: 'Campo de Futebol 1', 
      emoji: '⚽', 
      status: 'active',
      startTime: new Date().getTime() + (5 * 60000),
    },
  ]);

  const [reservaParaValidar, setReservaParaValidar] = useState(null);

  const isToday = (dateTimestamp) => {
    return new Date().toDateString() === new Date(dateTimestamp).toDateString();
  };

  const isTempoDeValidacao = (startTime) => {
    const agora = Date.now();
    const limiteInferior = startTime - (15 * 60000);
    const limiteSuperior = startTime + (15 * 60000);
    return isToday(startTime) && agora >= limiteInferior && agora <= limiteSuperior;
  };

  const verificarValidacaoGlobal = () => {
    const agora = Date.now();
    const encontrou = reservas.find(res => {
      const limiteInferior = res.startTime - (15 * 60000);
      const limiteSuperior = res.startTime + (15 * 60000);
      
      return res.status === 'active' && 
             isToday(res.startTime) && 
             agora >= limiteInferior && agora <= limiteSuperior;
    });
    
    setReservaParaValidar(encontrou || null);
  };

  useEffect(() => {
    verificarValidacaoGlobal();
    const interval = setInterval(verificarValidacaoGlobal, 10000);
    return () => clearInterval(interval);
  }, [reservas]);

  const finalizarReserva = (id) => {
    setReservas(prev => prev.map(r => r.id === id ? { ...r, status: 'validated' } : r));
  };

  return (
    <ReservaContext.Provider value={{ reservas, reservaParaValidar, finalizarReserva, isToday, isTempoDeValidacao }}>
      {children}
    </ReservaContext.Provider>
  );
}

export function useReservas() {
  return useContext(ReservaContext);
}