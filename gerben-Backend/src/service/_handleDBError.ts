// src/service/_handleDBError.ts
import ServiceError from '../core/serviceError';

const handleDBError = (error: any) => {

  const { code = '', message } = error;

  if (code === 'P2002') {
    switch (true) {
      case message.includes('idx_category_name_unique'):
        throw ServiceError.validationFailed(
          'A category with this name already exists',
        );
      // case message.includes('idx_user_email_unique'):
      //   throw ServiceError.validationFailed(
      //     'There is already a user with this email address',
      //   );
      default:
        throw ServiceError.validationFailed('This item already exists');
    }
  }

  if (code === 'P2025') {
    switch (true) {
      case message.includes('fk_product_category_id'):
        throw ServiceError.notFound('This category does not exist');
      case message.includes('fk_product_user'):
        throw ServiceError.notFound('This user does not exist');
      case message.includes('category'):
        throw ServiceError.notFound('No category with this id exists');
      case message.includes('user'):
        throw ServiceError.notFound('No user with this id exists');
      case message.includes('product'):
        throw ServiceError.notFound('No product with this id exists');
      default:
        throw ServiceError.notFound(message);
    }
  }

  if (code === 'P2003') {
    switch (true) {
      case message.includes('category_id'):
        throw ServiceError.conflict(
          'This category does not exist or is still linked to products',
        );
      case message.includes('user_id'):
        throw ServiceError.conflict(
          'This user does not exist or is still linked to products',
        );
      default:
        throw ServiceError.conflict('Foreign key constraint failed: ' + message);

    }
  }

  // Rethrow error because we don't know what happened
  throw error;
};

export default handleDBError;
