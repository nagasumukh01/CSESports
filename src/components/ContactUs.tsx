import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { useRef, useEffect } from "react";

// Define form schema with Zod
const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Invalid email address" }),
  query: z.string().min(10, { message: "Query must be at least 10 characters" }),
});

type FormData = z.infer<typeof formSchema>;

export default function ContactUs() {
  const formRef = useRef<HTMLFormElement>(null);

  // Initialize EmailJS once on mount (for `publicKey`)
  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_USER_ID); // Use PUBLIC_KEY (or USER_ID)
  }, []);

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  // Handle form submission
  const onSubmit = async (data: FormData) => {
    try {
      const currentTime = new Date().toLocaleString("en-US", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
      });

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const userId = import.meta.env.VITE_EMAILJS_USER_ID;

      // This field mapping must match your EmailJS template variables
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          name: data.name,
          email: data.email,
          message: data.query,
          time: currentTime,
        },
        userId
      );
      toast.success("Message sent successfully!");
      reset();
      console.log("Email sent:", result.text);
    } catch (error: any) {
      toast.error("Failed to send message. Please try again.");
      console.error("EmailJS error details:", {
        status: error.status,
        text: error.text,
        message: error.message,
      });
    }
  };

  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium">
            Name
          </label>
          <Input
            id="name"
            {...register("name")}
            className="mt-1"
            placeholder="Enter your name"
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            Email
          </label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            className="mt-1"
            placeholder="Enter your email"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="query" className="block text-sm font-medium">
            Query
          </label>
          <Textarea
            id="query"
            {...register("query")}
            className="mt-1"
            placeholder="Enter your query"
            rows={4}
          />
          {errors.query && (
            <p className="text-red-500 text-sm mt-1">{errors.query.message}</p>
          )}
        </div>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </div>
  );
}
