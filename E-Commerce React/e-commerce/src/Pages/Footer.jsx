import React from "react";
import { NavLink, useLocation } from "react-router-dom";

export default function Footer() {
  const location = useLocation();
  const pages = ["/", "/home2", "/home3"];

  // اعرف الصفحة الحالية
  const currentIndex = pages.indexOf(location.pathname);

  // Previous و Next
  const prevPage = pages[(currentIndex - 1 + pages.length) % pages.length];
  const nextPage = pages[(currentIndex + 1) % pages.length];

  return (
    <div>
      <div className="mt-[5%] w-[90%] sm:w-[60%] md:w-[40%] lg:w-[20%] 
            mx-auto text-center mb-[1%] text-sky-500 
            flex flex-col sm:flex-row justify-center gap-2">
        {/* Previous */}
        <button className="border border-gray-300 text-gray-400 p-2 rounded">
          <NavLink
            to={prevPage}
            className={({ isActive }) =>
              isActive
                ? "bg-blue-500 text-white p-2 rounded"
                : "p-2 rounded"
            }
          >
            Previous
          </NavLink>
        </button>

        {/* أرقام الصفحات */}
        {pages.map((page, index) => (
          <button key={page} className="border border-gray-300 p-2 rounded">
            <NavLink
              to={page}
              end
              className={({ isActive }) =>
                isActive
                  ? "bg-blue-500 text-white p-2 rounded"
                  : "p-2 rounded"
              }
            >
              {index + 1}
            </NavLink>
          </button>
        ))}

        {/* Next */}
        <button className="border border-gray-300 p-2 rounded">
          <NavLink
            to={nextPage}
            className={({ isActive }) =>
              isActive
                ? "bg-blue-500 text-white p-2 rounded"
                : "p-2 rounded"
            }
          >
            Next
          </NavLink>
        </button>
      </div>
    </div>
  );
}
