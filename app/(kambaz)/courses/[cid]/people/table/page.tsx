"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as accountClient from "../../../../account/client";
import * as coursesClient from "../../../client";
import { emptyUser, type User } from "../../../../account/AccountContext";
import PeopleTable from "../Table";
export default function PeopleTablePage() {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const [users, setUsers] = useState<User[]>([]);
  const [person, setPerson] = useState<User>(emptyUser);
  const loadUsers = async () => {
    setUsers(await accountClient.findUsersForCourse(courseId));
  };
  useEffect(() => {
    loadUsers();
  }, [courseId]);
  const addPerson = async () => {
    if (!person.firstName || !person.lastName) return;
    await accountClient.createUserForCourse(courseId, person);
    setPerson(emptyUser);
    await loadUsers();
  };
  const unenrollPerson = async (userId: string) => {
    await coursesClient.unenrollFromCourse(userId, courseId);
    await loadUsers();
  };
  return (
    <div id="wd-people-page">
      <div id="wd-add-person-form" className="mb-4 flex flex-wrap items-center gap-2">
        <input
          placeholder="First name"
          id="wd-person-first-name"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
          value={person.firstName}
          onChange={(e) => setPerson({ ...person, firstName: e.target.value })}
        />
        <input
          placeholder="Last name"
          id="wd-person-last-name"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
          value={person.lastName}
          onChange={(e) => setPerson({ ...person, lastName: e.target.value })}
        />
        <input
          placeholder="Login ID"
          id="wd-person-login-id"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
          value={person.loginId}
          onChange={(e) => setPerson({ ...person, loginId: e.target.value })}
        />
        <input
          placeholder="Section"
          id="wd-person-section"
          className="rounded border border-neutral-300 px-2 py-1 text-sm"
          value={person.section}
          onChange={(e) => setPerson({ ...person, section: e.target.value })}
        />
        <select
          id="wd-person-role"
          className="rounded border border-neutral-300 bg-white px-2 py-1 text-sm"
          value={person.role}
          onChange={(e) => setPerson({ ...person, role: e.target.value })}
        >
          <option value="STUDENT">STUDENT</option>
          <option value="TA">TA</option>
          <option value="FACULTY">FACULTY</option>
        </select>
        <button
          type="button"
          id="wd-add-person-click"
          className="rounded bg-green-600 px-3 py-1 text-sm font-medium text-white"
          onClick={addPerson}
        >
          Add Person
        </button>
      </div>
      <PeopleTable
        users={users}
        fetchUsers={() => void loadUsers()}
        onUnenroll={(userId) => void unenrollPerson(userId)}
      />
    </div>
  );
}