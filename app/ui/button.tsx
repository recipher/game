import { css, type CSSMixinDescriptor, type Handle, type Props } from 'remix/component'

export type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
export type ButtonSize = 'default' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg'

export interface ButtonVariantOptions {
  variant?: ButtonVariant
  size?: ButtonSize
}

export interface ButtonProps extends Props<'button'>, ButtonVariantOptions {}

const base = css({
  display: 'inline-flex',
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  borderRadius: 'calc(var(--radius) - 2px)',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
  whiteSpace: 'nowrap',
  transitionProperty: 'all',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  outlineStyle: 'none',
  boxShadow: 'var(--tw-ring-shadow), var(--tw-shadow)',
  '&:focus-visible': {
    borderColor: 'var(--ring)',
    '--tw-ring-shadow': '0 0 0 3px var(--tw-ring-color, color-mix(in oklab, var(--ring) 50%, transparent))',
  },
  '&:disabled': { pointerEvents: 'none', opacity: 0.5 },
  '&[aria-invalid="true"]': {
    borderColor: 'var(--destructive)',
    '--tw-ring-color': 'color-mix(in oklab, var(--destructive) 20%, transparent)',
  },
  '.dark &[aria-invalid="true"]': {
    '--tw-ring-color': 'color-mix(in oklab, var(--destructive) 40%, transparent)',
  },
  '& svg': { pointerEvents: 'none', flexShrink: 0 },
  '& svg:not([class*="size-"])': { width: '1rem', height: '1rem' },
})

const variants: Record<ButtonVariant, CSSMixinDescriptor> = {
  default: css({
    backgroundColor: 'var(--primary)',
    color: 'var(--primary-foreground)',
    '&:hover': { backgroundColor: 'color-mix(in oklab, var(--primary) 90%, transparent)' },
  }),
  destructive: css({
    backgroundColor: 'var(--destructive)',
    color: 'white',
    '--tw-ring-color': 'color-mix(in oklab, var(--destructive) 20%, transparent)',
    '&:hover': { backgroundColor: 'color-mix(in oklab, var(--destructive) 90%, transparent)' },
    '.dark &': {
      backgroundColor: 'color-mix(in oklab, var(--destructive) 60%, transparent)',
      '--tw-ring-color': 'color-mix(in oklab, var(--destructive) 40%, transparent)',
    },
  }),
  outline: css({
    borderWidth: '1px',
    backgroundColor: 'var(--background)',
    '--tw-shadow': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
    '.dark &': {
      borderColor: 'var(--input)',
      backgroundColor: 'color-mix(in oklab, var(--input) 30%, transparent)',
    },
    '.dark &:hover': { backgroundColor: 'color-mix(in oklab, var(--input) 50%, transparent)' },
    '.dark &:focus-visible': { borderColor: 'var(--ring)' },
  }),
  secondary: css({
    backgroundColor: 'var(--secondary)',
    color: 'var(--secondary-foreground)',
    '&:hover': { backgroundColor: 'color-mix(in oklab, var(--secondary) 80%, transparent)' },
  }),
  ghost: css({
    '&:hover': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
    '.dark &:hover': { backgroundColor: 'color-mix(in oklab, var(--accent) 50%, transparent)' },
  }),
  link: css({
    color: 'var(--primary)',
    textUnderlineOffset: '4px',
    '&:hover': { textDecorationLine: 'underline' },
  }),
}

const smallIcons = { '& svg:not([class*="size-"])': { width: '0.75rem', height: '0.75rem' } }

const sizes: Record<ButtonSize, CSSMixinDescriptor> = {
  default: css({
    height: '2.25rem',
    paddingInline: '1rem',
    paddingBlock: '0.5rem',
    '&:has(>svg)': { paddingInline: '0.75rem' },
  }),
  xs: css({
    height: '1.5rem',
    gap: '0.25rem',
    borderRadius: 'calc(var(--radius) - 2px)',
    paddingInline: '0.5rem',
    fontSize: '0.75rem',
    lineHeight: 'calc(1 / 0.75)',
    '&:has(>svg)': { paddingInline: '0.375rem' },
    ...smallIcons,
  }),
  sm: css({
    height: '2rem',
    gap: '0.375rem',
    borderRadius: 'calc(var(--radius) - 2px)',
    paddingInline: '0.75rem',
    '&:has(>svg)': { paddingInline: '0.625rem' },
  }),
  lg: css({
    height: '2.5rem',
    borderRadius: 'calc(var(--radius) - 2px)',
    paddingInline: '1.5rem',
    '&:has(>svg)': { paddingInline: '1rem' },
  }),
  icon: css({ width: '2.25rem', height: '2.25rem' }),
  'icon-xs': css({
    width: '1.5rem',
    height: '1.5rem',
    borderRadius: 'calc(var(--radius) - 2px)',
    ...smallIcons,
  }),
  'icon-sm': css({ width: '2rem', height: '2rem' }),
  'icon-lg': css({ width: '2.5rem', height: '2.5rem' }),
}

/**
 * The `buttonVariants()` of shadcn/ui. Returns a mix you can put on any element, which is how
 * you render "something that looks like a button" (shadcn's `asChild`), e.g.
 * `<a href="/login" mix={buttonVariants({ variant: 'outline' })}>Login</a>`.
 */
export function buttonVariants({ variant = 'default', size = 'default' }: ButtonVariantOptions = {}) {
  return [base, variants[variant], sizes[size]]
}

export function Button(handle: Handle<ButtonProps>) {
  return () => {
    let { variant = 'default', size = 'default', mix, ...props } = handle.props

    return (
      <button
        data-slot="button"
        data-variant={variant}
        data-size={size}
        {...props}
        mix={[buttonVariants({ variant, size }), mix]}
      />
    )
  }
}
