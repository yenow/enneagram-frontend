<template>
  <div class="flex flex-col items-center justify-center min-h-screen p-4">
    <h1 class="text-2xl font-bold text-pastel-primary mb-6">AlertDialog Demo</h1>
    <Button @click="showAlert">Show Alert Dialog</Button>
  </div>
</template>

<script setup lang="ts">
import { useAlertDialogStore } from '~/stores/useAlertDialog';
import { Button } from '~/components/ui/button'; // Assuming Button is auto-imported or needs explicit import

const alertDialog = useAlertDialogStore();

const showAlert = () => {
  alertDialog.show(
    'Demo Alert',
    'This is a demonstration of the AlertDialog component.',
    () => {
      console.log('Alert dialog confirmed!');
    }
  );
};
</script>
