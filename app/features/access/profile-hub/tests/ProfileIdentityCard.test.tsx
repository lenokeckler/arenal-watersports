import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import ProfileIdentityCard from "../ProfileIdentityCard";
import { PROFILE_IDENTITY_COPY } from "../constants/ProfileIdentityCopy.constants";
import { PROFILE_IDENTITY } from "./ProfileIdentity.constants";

it("shows the name, the username, the role, the areas and the marks of the person", () => {
  render(
    <ProfileIdentityCard identity={PROFILE_IDENTITY} />
  );

  expect(
    screen.getByText("Ana María Rojas")
  ).toBeInTheDocument();
  expect(screen.getByText("@anarojas")).toBeInTheDocument();
  expect(screen.getByText("AM")).toBeInTheDocument();
  expect(screen.getByText("Reservas")).toBeInTheDocument();
  expect(
    screen.getByText("Reservas · Operaciones")
  ).toBeInTheDocument();
  expect(screen.getByText("Guía")).toBeInTheDocument();
});

it("leaves out the areas when they only repeat the role", () => {
  render(
    <ProfileIdentityCard
      identity={{
        ...PROFILE_IDENTITY,
        areas: [PROFILE_IDENTITY.role],
      }}
    />
  );

  expect(
    screen.queryByText(PROFILE_IDENTITY_COPY.AREAS)
  ).not.toBeInTheDocument();
});

it("leaves out the marks when the person has none", () => {
  render(
    <ProfileIdentityCard
      identity={{ ...PROFILE_IDENTITY, marks: [] }}
    />
  );

  expect(
    screen.queryByText(PROFILE_IDENTITY_COPY.MARKS)
  ).not.toBeInTheDocument();
});
