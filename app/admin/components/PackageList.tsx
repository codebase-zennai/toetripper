"use client";

import React from "react";

export default function PackageList({
  packages,
  selectedPackageSlug,
  setSelectedPackageSlug,
  handleEditClick,
  handleDeleteClick,
}: {
  packages: any[];
  selectedPackageSlug: string | null;
  setSelectedPackageSlug: (slug: string) => void;
  handleEditClick: (pkg: any) => void;
  handleDeleteClick: (pkg: any) => void;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 w-12 text-center">
                Select
              </th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                Package
              </th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500">
                Destination
              </th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 text-right">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {packages.map((pkg) => (
              <tr
                key={pkg.slug}
                onClick={() => setSelectedPackageSlug(pkg.slug)}
                className={`transition-colors cursor-pointer ${
                  selectedPackageSlug === pkg.slug
                    ? "bg-blue-50/50"
                    : "hover:bg-slate-50/60"
                }`}
              >
                <td className="px-6 py-4 text-center">
                  <input
                    type="radio"
                    name="packageSelect"
                    className="w-4 h-4 text-[#193B9D] focus:ring-[#193B9D] cursor-pointer"
                    checked={selectedPackageSlug === pkg.slug}
                    onChange={() => setSelectedPackageSlug(pkg.slug)}
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="font-bold text-[#0B1736]">{pkg.title}</div>
                  <div className="text-xs text-slate-500">{pkg.category}</div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {pkg.destination}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEditClick(pkg);
                      }}
                      className="text-white bg-[#193B9D] hover:bg-[#153182] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteClick(pkg);
                      }}
                      className="text-white bg-red-600 hover:bg-red-700 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
