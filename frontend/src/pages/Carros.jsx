import ResourceCrud from '../components/ResourceCrud';
import { carrosService } from '../services/carros';

const columns = [
  { key: 'modelo', label: 'Modelo' },
  { key: 'ano', label: 'Ano' },
  { key: 'cor', label: 'Cor' },
];

const fields = [
  { name: 'modelo', label: 'Modelo', required: true, maxLength: 100, placeholder: 'Ex: Civic' },
  { name: 'ano', label: 'Ano', type: 'number', required: true, min: 1900, max: 2100, placeholder: '2024' },
  { name: 'cor', label: 'Cor', required: false, maxLength: 50, placeholder: 'Opcional' },
];

export default function Carros() {
  return (
    <ResourceCrud
      title="Carros"
      columns={columns}
      fields={fields}
      service={carrosService}
      getItemId={(item) => item._id}
    />
  );
}
