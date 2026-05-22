import CreateUserForm from "@/app/components/create/user/CreateUserForm";


export default function createUserPaage() {

    return (
        <>
            <section className="w-full p-10">
                <h3 className='text-3xl p-20 text-center text-(--primary) font-semibold'>Crear Lead nuevo</h3>
                <CreateUserForm />
            </section>
        </>
    )

}