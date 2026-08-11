"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { businessEnquiryTopics } from "@/lib/contact-data";
import { cn } from "@/lib/utils";

type ContactFormValues = {
  fullName: string;
  email: string;
  phone: string;
  enquiryType: string;
  message: string;
};

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[#E8D5CE] bg-[#FFFCFA] px-3.5 py-2.5 text-sm text-[#1D1D1D] outline-none transition duration-300 placeholder:text-[#9CA3AF] focus:border-[#A51E22]/50 focus:bg-white focus:ring-2 focus:ring-[#A51E22]/12";

const RED = "#A51E22";

const enquiryTypes = ["General Message", ...businessEnquiryTopics] as const;

export function ContactFormSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactFormValues>({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      enquiryType: "General Message",
      message: "",
    },
  });

  const onSubmit = handleSubmit(async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    reset();
  });

  return (
    <section
      id="enquiry-form"
      className="scroll-mt-28 bg-[#F5EEE8] py-14 md:py-16"
      aria-labelledby="form-heading"
    >
      <div className="container-site">
        <div className="container-content">
          <FadeIn className="mx-auto max-w-2xl">
            <div className="mb-7 text-center">
              <p
                className="text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: RED }}
              >
                Write To Us
              </p>
              <h2
                id="form-heading"
                className="mt-3 font-[family-name:var(--font-playfair)] text-[clamp(1.75rem,3.5vw,2.35rem)] text-[#1D1D1D]"
              >
                Send an enquiry
              </h2>
              <p className="mt-2 text-sm text-[#6B7280]">
                Partnerships, dealership, or a general message — one short form.
              </p>
            </div>

            <form
              onSubmit={onSubmit}
              className="rounded-[1.25rem] border border-[#E8D5CE] bg-white p-5 shadow-[0_10px_32px_rgba(40,24,16,0.05)] sm:p-6"
              noValidate
            >
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="text-xs font-semibold text-[#1D1D1D]"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    autoComplete="name"
                    className={cn(fieldClass, errors.fullName && "border-[#A51E22]")}
                    placeholder="Your name"
                    {...register("fullName", {
                      required: "Required",
                    })}
                  />
                  {errors.fullName ? (
                    <p className="mt-1 text-xs text-[#A51E22]" role="alert">
                      {errors.fullName.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold text-[#1D1D1D]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className={cn(fieldClass, errors.email && "border-[#A51E22]")}
                    placeholder="you@company.com"
                    {...register("email", {
                      required: "Required",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Invalid email",
                      },
                    })}
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-[#A51E22]" role="alert">
                      {errors.email.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="text-xs font-semibold text-[#1D1D1D]"
                  >
                    Phone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    className={cn(fieldClass, errors.phone && "border-[#A51E22]")}
                    placeholder="+91 XXXXX XXXXX"
                    {...register("phone", { required: "Required" })}
                  />
                  {errors.phone ? (
                    <p className="mt-1 text-xs text-[#A51E22]" role="alert">
                      {errors.phone.message}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="enquiryType"
                    className="text-xs font-semibold text-[#1D1D1D]"
                  >
                    Enquiry Type
                  </label>
                  <select
                    id="enquiryType"
                    className={cn(fieldClass, "cursor-pointer")}
                    {...register("enquiryType")}
                  >
                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="text-xs font-semibold text-[#1D1D1D]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    className={cn(
                      fieldClass,
                      "min-h-[88px] resize-y",
                      errors.message && "border-[#A51E22]"
                    )}
                    placeholder="Brief details..."
                    {...register("message", { required: "Required" })}
                  />
                  {errors.message ? (
                    <p className="mt-1 text-xs text-[#A51E22]" role="alert">
                      {errors.message.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button
                  type="submit"
                  size="sm"
                  disabled={isSubmitting}
                  className="min-h-10 rounded-full px-6 text-white"
                  style={{ backgroundColor: RED }}
                >
                  {isSubmitting ? "Sending..." : "Submit"}
                </Button>
                {isSubmitSuccessful ? (
                  <p className="text-xs font-medium text-[#1D1D1D]" role="status">
                    Message received — thank you.
                  </p>
                ) : null}
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
