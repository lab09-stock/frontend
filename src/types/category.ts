export type Category = {
  id: string;
  name: string;
};

export type CategoryInput = Pick<Category, "name">;
