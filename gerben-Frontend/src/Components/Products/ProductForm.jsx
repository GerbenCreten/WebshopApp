// src/components/transactions/ProductForm.jsx
import { useForm } from 'react-hook-form'; // 👈 1
import Category from '../categories/Category';
import { img } from 'framer-motion/client';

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

export default function ProductForm({ categories = [] }) {

    const product = EMPTY_PRODUCT;
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
        category_id: product?.Category.id,
        price: product?.price,
        imgUrl: product?.imgUrl,
        description: product?.description,
        user_id: product?.user.id,
      },
  }); // 👈 2, 4 en 6

  const onSubmit = (values) => {
    console.log(JSON.stringify(values));
    // Nieuwe transactie moet nog worden opgeslagen
    reset(); 
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className='w-50 mb-3'>
        <div className='mb-3'>
          <label htmlFor='userId' className='form-label'>
            User Id
          </label>
          <input
            {...register('userId')}
            id='userId'
            type='number'
            className='form-control'
            placeholder='userid'
            required
          />
        </div>
        <div className='mb-3'>
          <label htmlFor='places' className='form-label'>
            Category
          </label>
          <select
            {...register('category_id')}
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
        </div>
        <div className='mb-3'>
          <label htmlFor='description' className='form-label'>
            Description
          </label>
         <input
            {...register('description')}
            id='description'
            type='string'
            className='form-control'
            required
          />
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
            required
          />
        </div>

        <div className='mb-3'>
          <label htmlFor='price' className='form-label'>
            Price
          </label>
         <input
            {...register('price')}
            id='price'
            type='double'
            className='form-control'
            required
          />
        </div>
        <div className='clearfix'>
          <div className='btn-group float-end'>
            <button type='submit' className='btn btn-primary'>
              Add transaction
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
