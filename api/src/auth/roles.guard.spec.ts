import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from './roles.guard';

describe('RolesGuard', () => {
  const reflector = { getAllAndOverride: jest.fn() };
  const guard = new RolesGuard(reflector as unknown as Reflector);
  const context = (user?: { role: string }) =>
    ({
      getHandler: () => null,
      getClass: () => null,
      switchToHttp: () => ({ getRequest: () => ({ user }) }),
    }) as unknown as ExecutionContext;

  beforeEach(() => jest.clearAllMocks());

  it('lets any authenticated user through when no roles are required', () => {
    reflector.getAllAndOverride.mockReturnValue(undefined);
    expect(guard.canActivate(context({ role: 'PATRON' }))).toBe(true);
  });

  it('blocks a PATRON from a LIBRARIAN-only route', () => {
    reflector.getAllAndOverride.mockReturnValue(['LIBRARIAN']);
    expect(() => guard.canActivate(context({ role: 'PATRON' }))).toThrow(
      ForbiddenException,
    );
  });

  it('allows a LIBRARIAN on a LIBRARIAN-only route', () => {
    reflector.getAllAndOverride.mockReturnValue(['LIBRARIAN']);
    expect(guard.canActivate(context({ role: 'LIBRARIAN' }))).toBe(true);
  });

  it('blocks when there is no user on the request', () => {
    reflector.getAllAndOverride.mockReturnValue(['LIBRARIAN']);
    expect(() => guard.canActivate(context(undefined))).toThrow(ForbiddenException);
  });
});
