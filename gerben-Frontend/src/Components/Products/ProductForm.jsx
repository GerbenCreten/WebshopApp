// src/components/transactions/ProductForm.jsx
import { useForm } from 'react-hook-form'; // 👈 1
import Category from '../categories/Category';
import { img } from 'framer-motion/client';
import { useNavigate } from 'react-router';

const validationRules = {
    name: {
        required: 'Name is required',
      },
    user_id: {
      required: 'User is required',
      min: { value: 1, message: 'min 1' },
    },
    category_id: {
        required: 'Category is required',
        min: { value: 1, message: 'min 1' },
      },
    description: {
        required: 'Description is required',      
    },
    price: {
        required: 'Price is required',
        min: { value: 0.01, message: 'min 0.01' },
      },
    name: {
        required: 'Name is required',
      },
};
const  EMPTY_PRODUCT = {
    user: {
        id: "",
        name: "",
    },
    Category: {
        id: "",
        name: "",
    },
    description: '',
    imgUrl: '',
    price: 0.0,
};

export default function ProductForm({ categories = [],product = EMPTY_PRODUCT, saveProduct }) {
  const navigate = useNavigate();

  const { register, handleSubmit, formState: {errors, isValid}, reset } = useForm({
    mode: 'onBlur',
    defaultValues: {
        name: product?.name,
        category_id: product?.category_id,
        price: product?.price,
        imgUrl: product?.imgUrl,
        description: product?.description,
        user_id: product?.user_id,
      },
  }); // 👈 2, 4 en 6

  const onSubmit = async (values) => {
    if(!isValid) return;
    console.log(JSON.stringify(values));
    // Nieuwe transactie moet nog worden opgeslagen
    await saveProduct({
      id: product?.id,
      ...values,
    },
    {
        throwOnError: false,
        onSuccess: () => {
            navigate('/products')
        },
    });
    reset(); 
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className='w-50 mb-3'>
        <div className='mb-3'>
          <label htmlFor='name' className='form-label'>
            name
          </label>
          <input
            {...register('name', validationRules.name)}
            id='name'
            type='string'
            className='form-control'
            placeholder='name'
            required
          />
        {errors.name && <p className="form-text text-danger fw-bold" style={{ color: 'red' }}>{errors.name.message}</p> }

        </div>
        <div className='mb-3'>
          <label htmlFor='user_id' className='form-label'>
            User Id
          </label>
          <input
            {...register('user_id', validationRules.user_id)}
            id='user_id'
            type='number'
            className='form-control'
            placeholder='user_id'
            required
          />
        {errors.user_id && <p className="form-text text-danger fw-bold" style={{ color: 'red' }}>{errors.user_id.message}</p> }

        </div>
        <div className='mb-3'>
          <label htmlFor='places' className='form-label'>
            Category
          </label>
          <select
            {...register('category_id', validationRules.category_id)}
            id='categories'
            className='form-select'
            required
          >
            <option value='' disabled>
              -- Select a place --
            </option>
            {categories.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
          {errors.category_id && <p className="form-text text-danger fw-bold" style={{ color: 'red' }}>{errors.category_id.message}</p> }
        </div>
        <div className='mb-3'>
          <label htmlFor='description' className='form-label'>
            Description
          </label>
         <input
            {...register('description', validationRules.description)}
            id='description'
            type='string'
            className='form-control'
            required
          />
          {errors.description && <p className="form-text text-danger fw-bold" style={{ color: 'red' }}>{errors.description.message}</p> }
        </div>

        <div className='mb-3'>
          <label htmlFor='imgUrl' className='form-label'>
            Image URL
          </label>
         <input
            {...register('imgUrl')}
            id='imgUrl'
            type='string'
            className='form-control'
          />
        </div>

        <div className='mb-3'>
          <label htmlFor='price' className='form-label'>
            Price
          </label>
         <input
            {...register('price', validationRules.price)}
            id='price'
            type='double'
            className='form-control'
            required
          />
          {errors.price && <p className="form-text text-danger fw-bold" style={{ color: 'red' }}>{errors.price.message}</p> }
        </div>
        <div className='clearfix'>
          <div className='btn-group float-end'>
            <button type='submit' className='btn btn-primary'>
              {product?.id
              ? "Save product":
               "Add product"

              }
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
