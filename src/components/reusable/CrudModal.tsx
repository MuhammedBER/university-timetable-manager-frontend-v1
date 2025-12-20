// src/components/reusable/CrudModal.tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import type { Path } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import React from "react";

export interface FormFieldConfig {
  name: string;
  label: string;
  type: "text" | "number" | "password"; // Add more types as needed
}

interface CrudModalProps<T extends z.ZodType<any, any>> {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: z.infer<T>) => void;
  title: string;
  formFields: FormFieldConfig[];
  validationSchema: T;
  defaultValues?: Partial<z.infer<T>>;
}

export function CrudModal<T extends z.ZodType<any, any>>({
  isOpen,
  onClose,
  onSave,
  title,
  formFields,
  validationSchema,
  defaultValues,
}: CrudModalProps<T>) {
  type FormValues = z.infer<T>;

  const form = useForm<FormValues>({
    resolver: zodResolver(validationSchema) as any,
    defaultValues: (defaultValues || {}) as any,
  });

  React.useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues as any);
    }
  }, [defaultValues, form]);

  const onSubmit = (data: FormValues) => {
    onSave(data);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {formFields.map((field) => (
              <FormField
                key={field.name}
                control={form.control}
                name={field.name as Path<FormValues>}
                render={({ field: formField }) => (
                  <FormItem>
                    <FormLabel>{field.label}</FormLabel>
                    <FormControl>
                      <Input
                        type={field.type}
                        {...formField}
                        value={formField.value ?? ""}
                        onChange={(e) => {
                          const value =
                            field.type === "number"
                              ? Number(e.target.value)
                              : e.target.value;
                          formField.onChange(value);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
