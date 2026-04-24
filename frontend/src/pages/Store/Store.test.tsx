import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import Store from "./Store";
import productsJson from "../../../public/products.json" assert { type: 'json' };
import axios from "axios";

jest.mock("axios");

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  quantityInStock: number;
}

const mockedAxios = axios as jest.Mocked<typeof axios>;
const products: Product[] = productsJson as unknown as Product[];
const mockFetch = (data: Product[]) => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => data,
    })
  ) as jest.Mock;
};

const mockAxiosPost = (data: Product[]) => {
  mockedAxios.post.mockResolvedValue({ data });
};

describe("Store Component", () => {
  beforeAll(() => {
    mockAxiosPost(products);
    mockFetch(products);
  });
  
  test("Renders the main page", () => {
    render(<Store />);
  });

});
