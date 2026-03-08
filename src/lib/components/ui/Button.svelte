<script lang="ts">
  import { cn } from '$lib/utils/css';
  import { createEventDispatcher } from 'svelte';

  
  const dispatch = createEventDispatcher();

  export let variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary';
  export let size: 'sm' | 'md' | 'lg' = 'md';
  export let disabled: boolean = false;
  export let classname: string = '';
  export let type: 'button' | 'submit' | 'reset' = 'button';

 
  function handleClick(event: MouseEvent) {
    if (disabled) return;
    dispatch('click', event);
  }

  const variantClasses = {
    primary: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
    outline: 'border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-red-500',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-red-500'
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };

  $: buttonClasses = cn(
    'inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed',
    variantClasses[variant],
    sizeClasses[size],
    classname
  );
</script>


<button
  {type}
  class={buttonClasses}
  {disabled}
  on:click={handleClick}
  {...$$restProps}
>
  <slot />
</button>
