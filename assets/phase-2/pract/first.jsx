import './first.css'

export default function  Card1 () {

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Register User</h2>
            <form style={styles.form} onSubmit={handleSubmit}>
                <div style={styles.field}>
                    <label style={styles.label} htmlFor="username">Username</label>
                    <input
                        style={styles.input}
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter username"
                        required
                    />
                </div>

                <div style={styles.field}>
                    <label style={styles.label} htmlFor="email">Email</label>
                    <input
                        style={styles.input}
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email"
                        required
                    />
                </div>

                <div style={styles.field}>
                    <label style={styles.label} htmlFor="phone">Phone</label>
                    <input
                        style={styles.input}
                        type="tel"
                        id="phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter phone number"
                        required
                    />
                </div>

                <button style={styles.button} type="submit">Register</button>
            </form>
        </div>
    );



}