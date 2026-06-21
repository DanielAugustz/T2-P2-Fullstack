import ResourceCrud from '../components/ResourceCrud';
import { marcasRoupaService } from '../services/marcasRoupa';

const columns = [
  { key: 'nome', label: 'Nome' },
  { key: 'pais', label: 'País' },
];

const fields = [
  { name: 'nome', label: 'Nome', required: true, maxLength: 100, placeholder: 'Ex: Nike' },
  { name: 'pais', label: 'País', required: false, maxLength: 100, placeholder: 'Opcional' },
];

export default function MarcasRoupa() {
  return (
    <ResourceCrud
      title="Marcas de roupa"
      columns={columns}
      fields={fields}
      service={marcasRoupaService}
      getItemId={(item) => item._id}
    />
  );
}
