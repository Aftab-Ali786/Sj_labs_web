import { ButtonLink, PageHeader } from "@/components/ui";
export default function NotFound() {
  return (<PageHeader title="Page not found" intro="That page doesn't exist or has moved."><ButtonLink href="/">Back to home</ButtonLink></PageHeader>);
}
