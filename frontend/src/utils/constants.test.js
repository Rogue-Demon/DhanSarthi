import { describe, expect, it } from 'vitest';
import { APP_NAME } from './constants';
import { getDashboardPath, getInitials, getRoleLabel } from './dashboardPaths';

describe('application constants', () => {
  it('exposes the application name', () => {
    expect(APP_NAME).toBe('धनSarthi');
  });

  it('maps each authenticated role to its dashboard', () => {
    expect(getDashboardPath('student')).toBe('/student');
    expect(getDashboardPath('working-professional')).toBe('/working-professional');
    expect(getDashboardPath('business')).toBe('/business');
    expect(getRoleLabel('business')).toBe('Business');
  });

  it('creates initials from the authenticated name', () => {
    expect(getInitials('Aditi Sharma')).toBe('AS');
    expect(getInitials('')).toBe('U');
  });
});
