import { AppDataSource } from "../data-source.js";
import { Product } from "../entities/Product.js";

export class ProductServices {
  private productRepo = AppDataSource.getRepository(Product);

  listAll = async () => {
    return await this.productRepo.find();
  };

  create = async (productData: Partial<Product>) => {
    return await this.productRepo.save(productData);
  };

  update = async (id: number, productData: Partial<Product>) => {
    const product = await this.productRepo.findOneBy({ id: id });

    this.productRepo.merge(product!, productData);

    return await this.productRepo.save(product!);
  };

  delete = async (id: number) => {
    return this.productRepo.delete(id);
  };
}
