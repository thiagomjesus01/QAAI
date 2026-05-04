import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useContracts } from "./useContracts";

describe("useContracts", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("cria um contrato e define 'ballInCourt' baseado no paperSource", () => {
    const { result } = renderHook(() => useContracts());

    let createdId: number | undefined;
    act(() => {
      const created = result.current.createContract({
        name: "NDA",
        counterparty: "ACME Inc.",
        description: "Teste",
        paperSource: "counterparty",
      });
      createdId = created.id;
    });

    const created = result.current.contracts.find((c) => c.id === createdId);
    expect(created).toBeTruthy();
    expect(created?.name).toBe("NDA");
    expect(created?.paperSource).toBe("counterparty");
    expect(created?.ballInCourt).toBe("us");
    expect(created?.timeline[0]?.type).toBe("Created");
  });

  it("persiste contratos no localStorage", () => {
    const { result, unmount } = renderHook(() => useContracts());

    act(() => {
      result.current.createContract({
        name: "MSA",
        counterparty: "Beta LLC",
        description: "Persistência",
        paperSource: "ours",
      });
    });

    const storedRaw = localStorage.getItem("negotiation-tracker-contracts");
    expect(storedRaw).toBeTruthy();

    const parsed = JSON.parse(storedRaw as string) as unknown[];
    expect(Array.isArray(parsed)).toBe(true);
    expect(parsed.length).toBeGreaterThan(0);

    unmount();
  });
});

