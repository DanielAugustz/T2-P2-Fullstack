import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { carrosService } from '../services/carros';
import { motosService } from '../services/motos';
import { marcasRoupaService } from '../services/marcasRoupa';
import Loading from '../components/ui/Loading';

export default function Dashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [counts, setCounts] = useState({ carros: 0, motos: 0, marcas: 0 });

  useEffect(() => {
    async function loadCounts() {
      try {
        const [carros, motos, marcas] = await Promise.all([
          carrosService.list(),
          motosService.list(),
          marcasRoupaService.list(),
        ]);
        setCounts({
          carros: carros.length,
          motos: motos.length,
          marcas: marcas.length,
        });
      } catch {
        // mantém zeros se falhar
      } finally {
        setLoading(false);
      }
    }

    loadCounts();
  }, []);

  return (
    <div>
      <h1 className="mb-4 text-lg font-semibold">Olá, {user?.nome}</h1>

      {loading ? (
        <Loading />
      ) : (
        <ul className="space-y-1 text-sm">
          <li>Carros: <strong>{counts.carros}</strong></li>
          <li>Motos: <strong>{counts.motos}</strong></li>
          <li>Marcas de roupa: <strong>{counts.marcas}</strong></li>
        </ul>
      )}
    </div>
  );
}
