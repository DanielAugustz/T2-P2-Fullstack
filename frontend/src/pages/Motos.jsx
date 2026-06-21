import ResourceCrud from '../components/ResourceCrud';
import { motosService } from '../services/motos';

const columns = [
  { key: 'modelo', label: 'Modelo' },
  { key: 'cilindrada', label: 'Cilindrada (cc)' },
  { key: 'cor', label: 'Cor' },
];

const fields = [
  { name: 'modelo', label: 'Modelo', required: true, maxLength: 100, placeholder: 'Ex: CG 160' },
  { name: 'cilindrada', label: 'Cilindrada', type: 'number', required: true, min: 50, placeholder: '160' },
  { name: 'cor', label: 'Cor', required: false, maxLength: 50, placeholder: 'Opcional' },
];

export default function Motos() {
  return (
    <ResourceCrud
      title="Motos"
      columns={columns}
      fields={fields}
      service={motosService}
      getItemId={(item) => item._id}
    />
  );
}
