import { render, screen, fireEvent } from '@testing-library/vue';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Register from '@/components/Register.vue';
import axios from 'axios';

// Mock Axios
vi.mock('axios', () => ({
  default: {
    post: vi.fn(),
    defaults: {
      headers: {
        common: {
          Authorization: '',
        },
      },
    },
  },
}));

// Per-test router mock
let routerMock;

describe('Register.vue', () => {
  // Setup router for each test
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    routerMock = { push: vi.fn(), replace: vi.fn() };
  });

  it('renders the registration form correctly', async () => {
    render(Register, {
      global: {
        mocks: { $axios: axios, $router: routerMock },
      },
    });

    expect(screen.getByText('Create an Account')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Confirm Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Register' })).toBeInTheDocument();
    expect(screen.getByText('Already have an account?')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Login' })).toHaveAttribute('href', '/login');
  });

  it('allows input in form fields', async () => {
    render(Register, {
      global: {
        mocks: { $axios: axios, $router: routerMock },
      },
    });

    const nameInput = screen.getByLabelText('Name');
    const emailInput = screen.getByLabelText('Email Address');
    const passwordInput = screen.getByLabelText('Password');
    const confirmPasswordInput = screen.getByLabelText('Confirm Password');

    await fireEvent.update(nameInput, 'John Doe');
    await fireEvent.update(emailInput, 'john@example.com');
    await fireEvent.update(passwordInput, 'password123');
    await fireEvent.update(confirmPasswordInput, 'password123');

    expect(nameInput).toHaveValue('John Doe');
    expect(emailInput).toHaveValue('john@example.com');
    expect(passwordInput).toHaveValue('password123');
    expect(confirmPasswordInput).toHaveValue('password123');
  });

  it('toggles password visibility', async () => {
    render(Register, {
      global: {
        mocks: { $axios: axios, $router: routerMock },
      },
    });

    const passwordInput = screen.getByLabelText('Password');
    const togglePasswordButton = screen.getAllByRole('button', { name: '👁️' })[0];

    expect(passwordInput).toHaveAttribute('type', 'password');
    await fireEvent.click(togglePasswordButton);
    expect(passwordInput).toHaveAttribute('type', 'text');
    await fireEvent.click(togglePasswordButton);
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('toggles confirm password visibility', async () => {
    render(Register, {
      global: {
        mocks: { $axios: axios, $router: routerMock },
      },
    });

    const confirmPasswordInput = screen.getByLabelText('Confirm Password');
    const toggleConfirmPasswordButton = screen.getAllByRole('button', { name: '👁️' })[1];

    expect(confirmPasswordInput).toHaveAttribute('type', 'password');
    await fireEvent.click(toggleConfirmPasswordButton);
    expect(confirmPasswordInput).toHaveAttribute('type', 'text');
    await fireEvent.click(toggleConfirmPasswordButton);
    expect(confirmPasswordInput).toHaveAttribute('type', 'password');
  });

  it('submits the form and navigates on successful registration', async () => {
    axios.post.mockResolvedValueOnce({ data: { token: 'mock-token' } });
    const push = vi.spyOn(routerMock, 'push');

    render(Register, {
      global: {
        mocks: { $axios: axios, $router: routerMock },
      },
    });

    await fireEvent.update(screen.getByLabelText('Name'), 'John Doe');
    await fireEvent.update(screen.getByLabelText('Email Address'), 'john@example.com');
    await fireEvent.update(screen.getByLabelText('Password'), 'password123');
    await fireEvent.update(screen.getByLabelText('Confirm Password'), 'password123');

    await fireEvent.click(screen.getByRole('button', { name: 'Register' }));

    expect(axios.post).toHaveBeenCalledWith('/register', {
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      password_confirmation: 'password123',
    });
    expect(localStorage.getItem('token')).toBe('mock-token');
    expect(axios.defaults.headers.common['Authorization']).toBe('Bearer mock-token');
    expect(push).toHaveBeenCalledWith({ name: 'dashboard' });
  });

  it('displays error message on failed registration', async () => {
    axios.post.mockRejectedValueOnce({
      response: { data: { message: 'Email already exists' } },
    });

    render(Register, {
      global: {
        mocks: { $axios: axios, $router: routerMock },
      },
    });

    await fireEvent.update(screen.getByLabelText('Name'), 'John Doe');
    await fireEvent.update(screen.getByLabelText('Email Address'), 'john@example.com');
    await fireEvent.update(screen.getByLabelText('Password'), 'password123');
    await fireEvent.update(screen.getByLabelText('Confirm Password'), 'password123');

    await fireEvent.click(screen.getByRole('button', { name: 'Register' }));

    expect(await screen.findByText('Email already exists')).toBeInTheDocument();
  });

  it('displays default error message on unexpected error', async () => {
    axios.post.mockRejectedValueOnce(new Error('Network error'));

    render(Register, {
      global: {
        mocks: { $axios: axios, $router: routerMock },
      },
    });

    await fireEvent.update(screen.getByLabelText('Name'), 'John Doe');
    await fireEvent.update(screen.getByLabelText('Email Address'), 'john@example.com');
    await fireEvent.update(screen.getByLabelText('Password'), 'password123');
    await fireEvent.update(screen.getByLabelText('Confirm Password'), 'password123');

    await fireEvent.click(screen.getByRole('button', { name: 'Register' }));

    expect(await screen.findByText('Registration failed')).toBeInTheDocument();
  });
});