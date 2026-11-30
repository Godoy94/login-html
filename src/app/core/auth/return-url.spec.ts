import { safeReturnUrl } from './return-url';

describe('safeReturnUrl', () => {
  it('mantém um caminho interno', () => {
    expect(safeReturnUrl('/dashboard')).toBe('/dashboard');
    expect(safeReturnUrl('/dashboard?aba=1')).toBe('/dashboard?aba=1');
  });

  it('recusa endereços externos e valores vazios', () => {
    expect(safeReturnUrl(null)).toBe('/dashboard');
    expect(safeReturnUrl('')).toBe('/dashboard');
    expect(safeReturnUrl('https://exemplo.com')).toBe('/dashboard');
    expect(safeReturnUrl('//exemplo.com')).toBe('/dashboard');
    expect(safeReturnUrl('/\\exemplo.com')).toBe('/dashboard');
  });
});
