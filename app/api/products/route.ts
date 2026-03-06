import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data', 'products.json');

async function readProducts() {
  try {
    const json = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(json);
  } catch (err) {
    // if file doesn't exist or is empty, return empty array
    return [];
  }
}

async function writeProducts(data: unknown) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

export async function GET(request: NextRequest) {
  const products = await readProducts();
  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const products = await readProducts();

  const newProduct = {
    id: Date.now(),
    name: body.name,
    price: body.price,
    image: body.image,
  };

  products.push(newProduct);
  await writeProducts(products);

  return NextResponse.json(newProduct, { status: 201 });
}