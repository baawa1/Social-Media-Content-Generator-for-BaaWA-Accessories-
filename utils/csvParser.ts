import { Product } from '../types';

export const parseCSV = (csvText: string): Product[] => {
  const products: Product[] = [];
  
  // Normalize line endings
  const text = csvText.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  
  let field = '';
  let inQuotes = false;
  let currentRow: string[] = [];
  const rows: string[][] = [];

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const nextChar = text[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        // Handle escaped quotes ("") inside a quoted field
        field += '"';
        i++; // Skip the next quote
      } else {
        // Toggle quote state
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      // End of field
      currentRow.push(field);
      field = '';
    } else if (char === '\n' && !inQuotes) {
      // End of row
      currentRow.push(field);
      rows.push(currentRow);
      currentRow = [];
      field = '';
    } else {
      // Append character to current field
      field += char;
    }
  }
  
  // Handle the last field/row if file doesn't end with newline
  if (field || currentRow.length > 0) {
    currentRow.push(field);
    rows.push(currentRow);
  }

  // Skip header row (index 0) and map to Product objects
  for (let i = 1; i < rows.length; i++) {
    const cols = rows[i];
    
    // Basic validation: ensure we have enough columns
    // Schema: ID, SKU, Name, Link, Short Desc, Desc, Sale Price, Reg Price, Cat, Images, Brand
    if (cols.length >= 11) {
      // Helper to clean up any remaining outer whitespace if needed, though logic mostly handles it
      const clean = (val: string) => val ? val.trim() : '';

      products.push({
        id: clean(cols[0]),
        sku: clean(cols[1]),
        name: clean(cols[2]),
        link: clean(cols[3]),
        shortDescription: clean(cols[4]),
        description: clean(cols[5]),
        salePrice: clean(cols[6]),
        regularPrice: clean(cols[7]),
        categories: clean(cols[8]),
        // Images are comma-separated within the column
        images: clean(cols[9]).split(',').map(url => url.trim()).filter(Boolean),
        brand: clean(cols[10])
      });
    }
  }

  return products;
};