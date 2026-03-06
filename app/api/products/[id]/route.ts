import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const filePath = path.join(process.cwd(), 'data', 'products.json');

async function readProducts() {
  try {
    const json = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(json);
  } catch (err) {
    return [];
  }
}

async function writeProducts(data: unknown) {
  await fs.writeFile(filePath, JSON.stringify(data, null, 2));
}

export async function GET(request: NextRequest, context: any) {
  const { params } = context;
  const products = await readProducts();
  const prod = products.find((p: any) => p.id === parseInt(params.id, 10));
  if (!prod) return NextResponse.json({ message: 'Product not found' }, { status: 404 });
  return NextResponse.json(prod);
}

export async function PUT(request: NextRequest, context: any) {
  const { params } = context;
  const body = await request.json();
  const products = await readProducts();
  const index = products.findIndex((p: any) => p.id === parseInt(params.id, 10));
  if (index === -1) return NextResponse.json({ message: 'Product not found' }, { status: 404 });

  products[index] = { ...products[index], ...body };
  await writeProducts(products);
  return NextResponse.json(products[index]);
}

export async function DELETE(request: NextRequest, context: any) {
  const { params } = context;
  const products = await readProducts();
  const filtered = products.filter((p: any) => p.id !== parseInt(params.id, 10));
  if (filtered.length === products.length) {
    return NextResponse.json({ message: 'Product not found' }, { status: 404 });
  }
  await writeProducts(filtered);
  return NextResponse.json({ message: 'Deleted' });
}